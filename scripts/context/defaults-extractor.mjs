import ts from 'typescript';

export function extractDefaultsFromComponent(targetSymbol) {
  const defaults = new Map();
  const decl = targetSymbol.valueDeclaration || targetSymbol.declarations?.[0];
  if (!decl) return defaults;

  let funcNode = null;
  if (ts.isFunctionDeclaration(decl) || ts.isArrowFunction(decl) || ts.isFunctionExpression(decl)) {
    funcNode = decl;
  } else if (ts.isVariableDeclaration(decl) && decl.initializer) {
    if (ts.isArrowFunction(decl.initializer) || ts.isFunctionExpression(decl.initializer)) {
      funcNode = decl.initializer;
    } else if (ts.isCallExpression(decl.initializer) && decl.initializer.arguments.length > 0) {
      const arg0 = decl.initializer.arguments[0];
      if (ts.isArrowFunction(arg0) || ts.isFunctionExpression(arg0)) {
        funcNode = arg0;
      }
    }
  }

  if (!funcNode || funcNode.parameters.length === 0) return defaults;

  const firstParam = funcNode.parameters[0];
  if (ts.isObjectBindingPattern(firstParam.name)) {
    const sf = funcNode.getSourceFile();
    for (const el of firstParam.name.elements) {
      if (el.initializer) {
        const propName = el.propertyName ? el.propertyName.getText(sf) : el.name.getText(sf);
        const defaultVal = el.initializer.getText(sf).replace(/\s+/g, ' ');
        defaults.set(propName, defaultVal);
      }
    }
  }

  return defaults;
}

export function extractDefaultsFromStyles(targetSymbol) {
  const defaults = new Map();
  const decl = targetSymbol.valueDeclaration || targetSymbol.declarations?.[0];
  if (!decl || !ts.isVariableDeclaration(decl) || !decl.initializer) return defaults;

  const callExpr = decl.initializer;
  if (ts.isCallExpression(callExpr) && callExpr.arguments.length > 0) {
    const configObj = callExpr.arguments[0];
    if (ts.isObjectLiteralExpression(configObj)) {
      const sf = configObj.getSourceFile();
      for (const prop of configObj.properties) {
        if (
          ts.isPropertyAssignment(prop) &&
          prop.name.getText(sf) === 'defaultVariants' &&
          ts.isObjectLiteralExpression(prop.initializer)
        ) {
          for (const defProp of prop.initializer.properties) {
            if (ts.isPropertyAssignment(defProp)) {
              const key = defProp.name.getText(sf).replace(/['"]/g, '');
              const val = defProp.initializer.getText(sf).replace(/\s+/g, ' ');
              defaults.set(key, val);
            }
          }
        }
      }
    }
  }

  return defaults;
}
