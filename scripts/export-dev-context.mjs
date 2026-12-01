import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);

const flags = new Set(args.filter(a => a.startsWith('--')));
const requestedComponents = args.filter(a => !a.startsWith('--'));

const includeConfig = !flags.has('--no-config');
const includeAllComponents = flags.has('--all');

function buildTree(dir, prefix = '') {
  if (!fs.existsSync(dir)) return '';
  const entries = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter(e => !['node_modules', 'dist', '.git', 'storybook-static', 'coverage'].includes(e.name))
    .sort((a, b) => (a.isDirectory() === b.isDirectory() ? a.name.localeCompare(b.name) : a.isDirectory() ? -1 : 1));

  return entries
    .map((entry, idx) => {
      const isLast = idx === entries.length - 1;
      const connector = isLast ? '└── ' : '├── ';
      const nextPrefix = prefix + (isLast ? '    ' : '│   ');
      const fullPath = path.join(dir, entry.name);
      const subTree = entry.isDirectory() ? `\n${buildTree(fullPath, nextPrefix)}` : '';
      return `${prefix}${connector}${entry.name}${subTree}`;
    })
    .filter(Boolean)
    .join('\n');
}

function formatFileBlock(relPath) {
  const fullPath = path.join(rootDir, relPath);
  if (!fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) return null;

  const ext = path.extname(relPath).slice(1) || 'text';
  const content = fs.readFileSync(fullPath, 'utf8').trim();
  return `### \`${relPath}\`\n\`\`\`${ext}\n${content}\n\`\`\``;
}

function readFilesInDir(relDir, { excludeStories = true, allowedExts = /\.(ts|tsx|css|js|mjs|json|yml|yaml|html)$/ } = {}) {
  const absDir = path.join(rootDir, relDir);
  if (!fs.existsSync(absDir)) return [];

  const blocks = [];
  for (const name of fs.readdirSync(absDir).sort()) {
    const fullPath = path.join(absDir, name);
    if (fs.statSync(fullPath).isDirectory()) continue;
    if (excludeStories && name.endsWith('.stories.tsx')) continue;
    if (!allowedExts.test(name)) continue;

    const block = formatFileBlock(`${relDir}/${name}`);
    if (block) blocks.push(block);
  }
  return blocks;
}

const sections = [
  `# DEV_CONTEXT: \`@foxengton/ui-kit\`\nСгенерировано: ${new Date().toISOString()}`,
  `## 1. Структура каталогов\n\`\`\`text\n${buildTree(rootDir)}\n\`\`\``,
];

// 2. Все конфиги (корень, CI/CD, Storybook)
if (includeConfig) {
  const rootConfigs = [
    'package.json',
    'tsconfig.json',
    'tsup.config.ts',
    'vitest.config.ts',
    'eslint.config.ts',
    'tailwind.config.js',
    '.prettierrc',
    '.npmrc',
    '.gitignore',
  ];

  const configBlocks = [
    ...rootConfigs.map(formatFileBlock).filter(Boolean),
    ...readFilesInDir('.github/workflows', { excludeStories: false }),
    ...readFilesInDir('.storybook', { excludeStories: false }),
  ];

  sections.push(`## 2. Конфигурация, CI/CD и Storybook\n\n${configBlocks.join('\n\n')}`);
}

// 3. Соглашения и правила
const notesPath = path.join(rootDir, 'API_NOTES.md');
if (fs.existsSync(notesPath)) {
  sections.push(fs.readFileSync(notesPath, 'utf8').trim());
}

// 4. Ядро: стили, варианты, утилиты, RHF
sections.push(`## 3. Стили и токены (\`src/styles\`)\n\n${readFilesInDir('src/styles').join('\n\n')}`);
sections.push(`## 4. Общие варианты (\`src/lib\`)\n\n${readFilesInDir('src/lib').join('\n\n')}`);
sections.push(`## 5. Утилиты (\`src/utils\`)\n\n${readFilesInDir('src/utils').join('\n\n')}`);
sections.push(`## 6. RHF-обёртки (\`src/rhf\`)\n\n${readFilesInDir('src/rhf').join('\n\n')}`);

// 5. Компоненты
let targetDirs = ['src/components/form', 'src/components/field', 'src/components/button'];

if (includeAllComponents) {
  const componentsRoot = path.join(rootDir, 'src/components');
  targetDirs = fs
    .readdirSync(componentsRoot)
    .sort()
    .map(name => `src/components/${name}`);
} else if (requestedComponents.length > 0) {
  for (const comp of requestedComponents) {
    const rel = `src/components/${comp}`;
    if (!targetDirs.includes(rel)) targetDirs.push(rel);
  }
}

const compBlocks = targetDirs.flatMap(dir => readFilesInDir(dir));
sections.push(`## 7. Компоненты (${includeAllComponents ? 'Все' : targetDirs.length})\n\n${compBlocks.join('\n\n')}`);

const outputFile = path.join(rootDir, 'DEV_CONTEXT.md');
fs.writeFileSync(outputFile, sections.join('\n\n---\n\n'), 'utf8');
console.log(`✅ DEV_CONTEXT.md обновлён (секции: ${sections.length}${requestedComponents.length ? `, фокус: ${requestedComponents.join(', ')}` : ''})`);
