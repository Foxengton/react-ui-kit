import fs from 'node:fs';
import path from 'node:path';

import { collectEntryPoints } from './context/entry-points.mjs';
import { generatePublicApiMarkdown } from './context/type-formatter.mjs';

const rootDir = path.resolve(import.meta.dirname, '..');
const pkgJsonPath = path.join(rootDir, 'package.json');
const pkgRaw = fs.readFileSync(pkgJsonPath, 'utf8').trim();
const pkgName = JSON.parse(pkgRaw).name || '@foxengton/ui-kit';

const entryPoints = collectEntryPoints(rootDir, pkgName);

const sections = [
  `# Пакет \`${pkgName}\``,
  `Стили: \`import "${pkgName}/styles";\``,
  `## \`package.json\`\n\`\`\`json\n${pkgRaw}\n\`\`\``,
];

const notesPath = path.join(rootDir, 'API_NOTES.md');
if (fs.existsSync(notesPath)) {
  const notes = fs.readFileSync(notesPath, 'utf8').trim();
  if (notes) sections.push(notes);
}

const themePath = path.join(rootDir, 'src/styles/theme.css');
if (fs.existsSync(themePath)) {
  const themeCss = fs.readFileSync(themePath, 'utf8').trim();
  if (themeCss) sections.push(`## \`src/styles/theme.css\`\n\`\`\`css\n${themeCss}\n\`\`\``);
}

sections.push(generatePublicApiMarkdown(rootDir, entryPoints));

const outputFile = path.join(rootDir, 'PACKAGE_CONTEXT.md');
fs.writeFileSync(outputFile, sections.join('\n\n---\n\n'), 'utf8');
console.log(`✅ ${pkgName} -> ${outputFile} (${entryPoints.length} entry points)`);
