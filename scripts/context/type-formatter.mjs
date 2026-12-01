import ts from 'typescript';

import { extractDefaultsFromComponent, extractDefaultsFromStyles } from './defaults-extractor.mjs';
import { extractSymbolDocs } from './jsdoc-extractor.mjs';

function cleanTypeString(str, name = '') {
  if (name === 'IconName' || str.includes('"AcademicCapIcon" | "AdjustmentsHorizontalIcon"')) {
    return 'IconName (Heroicons v2)';
  }

  return str
    .replace(/\s*\|\s*undefined/g, '')
    .replace(/Omit<DetailedHTMLProps<HTMLAttributes<(\w+)>, \1>, "ref">/g, 'HTMLAttributes<$1>')
    .replace(/DetailedHTMLProps<(\w+)<(\w+)>, \2>/g, '$1<$2>')
    .replace(/CleanProps<[^>]+> & OurProps<[^>]+> & ClassNameOverride<[^>]+>.*$/g, 'HeadlessUI Props');
}

function collectCustomProps(type, seen = new Set()) {
  if (!type || seen.has(type)) return [];
  seen.add(type);

  const result = new Map();
  for (const prop of type.getProperties()) {
    const decl = prop.valueDeclaration || prop.declarations?.[0];
    if (decl && decl.getSourceFile().fileName.includes('node_modules')) continue;
    result.set(prop.getName(), prop);
  }

  if (type.isIntersection() || type.isUnion()) {
    for (const subType of type.types) {
      for (const prop of collectCustomProps(subType, seen)) {
        if (!result.has(prop.getName())) result.set(prop.getName(), prop);
      }
    }
  }

  return Array.from(result.values());
}

export function generatePublicApiMarkdown(rootDir, entryPoints) {
  const configPath = ts.findConfigFile(rootDir, ts.sys.fileExists, 'tsconfig.json');
  const configFile = ts.readConfigFile(configPath, ts.sys.readFile);
  const parsedConfig = ts.parseJsonConfigFileContent(configFile.config, ts.sys, rootDir);

  const program = ts.createProgram(
    entryPoints.map(e => e.filePath),
    parsedConfig.options,
  );
  const checker = program.getTypeChecker();
  const apiLines = ['## Public API'];

  for (const { importPath, filePath } of entryPoints) {
    const sourceFile = program.getSourceFile(filePath);
    if (!sourceFile) continue;

    const moduleSymbol = checker.getSymbolAtLocation(sourceFile);
    if (!moduleSymbol) continue;

    const exports = checker.getExportsOfModule(moduleSymbol);
    if (exports.length === 0) continue;

    apiLines.push('', `### \`${importPath}\``, '');
    const propsDefaultsMap = new Map();

    for (const sym of exports) {
      const name = sym.getName();
      const target = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;

      if (name.endsWith('Styles')) {
        const styleDefaults = extractDefaultsFromStyles(target);
        if (styleDefaults.size > 0) {
          const compName = name.charAt(0).toUpperCase() + name.slice(1, -6);
          propsDefaultsMap.set(`${compName}Props`, styleDefaults);
        }
      } else if (/^[A-Z]/.test(name)) {
        const compDefaults = extractDefaultsFromComponent(target);
        if (compDefaults.size > 0) {
          const existing = propsDefaultsMap.get(`${name}Props`) || new Map();
          for (const [k, v] of compDefaults) existing.set(k, v);
          propsDefaultsMap.set(`${name}Props`, existing);
        }
      }
    }

    for (const sym of exports) {
      const name = sym.getName();
      if (name.endsWith('Variants')) continue;

      const target = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
      const type = checker.getTypeOfSymbolAtLocation(target, sourceFile);
      const isTypeOnly = (target.flags & ts.SymbolFlags.Type) !== 0 && (target.flags & ts.SymbolFlags.Value) === 0;

      const { description: symbolDesc } = extractSymbolDocs(target, checker);
      const descSuffix = symbolDesc ? ` — ${symbolDesc}` : '';

      if (isTypeOnly) {
        const declaredType = checker.getDeclaredTypeOfSymbol(target);
        const isLiteralUnion = declaredType.isUnion() && declaredType.types.every(t => t.isLiteral());
        const customProps = isLiteralUnion ? [] : collectCustomProps(declaredType);

        if (customProps.length > 0) {
          const defaults = propsDefaultsMap.get(name);
          apiLines.push(`- **type \`${name}\`**:${descSuffix}`);
          for (const prop of customProps) {
            const propType = checker.getTypeOfSymbolAtLocation(prop, sourceFile);
            const optional = prop.flags & ts.SymbolFlags.Optional ? '?' : '';
            const cleaned = cleanTypeString(
              checker.typeToString(propType, sourceFile, ts.TypeFormatFlags.NoTruncation),
              prop.getName(),
            );

            const { description, defaultTag, deprecated } = extractSymbolDocs(prop, checker);
            const defaultVal = defaults?.get(prop.getName()) ?? defaultTag;

            const metaParts = [];
            if (deprecated) metaParts.push(`⚠️ @deprecated: ${deprecated}`);
            if (description) metaParts.push(description);
            const metaSuffix = metaParts.length > 0 ? ` — ${metaParts.join(' ')}` : '';

            apiLines.push(
              `  - \`${prop.getName()}${optional}: ${cleaned}${defaultVal !== undefined ? ` = ${defaultVal}` : ''}\`${metaSuffix}`,
            );
          }
        } else {
          const typeStr = cleanTypeString(checker.typeToString(declaredType, sourceFile, ts.TypeFormatFlags.NoTruncation), name);
          apiLines.push(`- **type \`${name}\`** = \`${typeStr}\`${descSuffix}`);
        }
      } else if (name.endsWith('Styles')) {
        apiLines.push(`- **export \`${name}\`**: \`tailwind-variants helper\`${descSuffix}`);
      } else {
        const callSignatures = type.getCallSignatures();
        if (callSignatures.length > 0) {
          const sig = callSignatures[0];
          const params = sig.parameters.map(p => {
            const pType = checker.getTypeOfSymbolAtLocation(p, sourceFile);
            const pStr = cleanTypeString(checker.typeToString(pType, sourceFile));
            return pStr.length > 60 ? `${p.getName()}` : pStr;
          });
          const retType = cleanTypeString(checker.typeToString(sig.getReturnType(), sourceFile));
          const kind = /^[A-Z]/.test(name) ? 'component' : 'export';
          apiLines.push(`- **${kind} \`${name}\`**: \`(${params.join(', ')}) => ${retType}\`${descSuffix}`);
        } else {
          apiLines.push(`- **export \`${name}\`**: \`${cleanTypeString(checker.typeToString(type, sourceFile))}\`${descSuffix}`);
        }
      }
    }
  }

  return apiLines.join('\n');
}
