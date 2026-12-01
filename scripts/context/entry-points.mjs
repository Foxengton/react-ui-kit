import fs from 'node:fs';
import path from 'node:path';

export function collectEntryPoints(rootDir, pkgName) {
  const entryPoints = [];
  const componentsDir = path.join(rootDir, 'src/components');

  if (fs.existsSync(componentsDir)) {
    for (const name of fs.readdirSync(componentsDir).sort()) {
      const indexPath = path.join(componentsDir, name, 'index.ts');
      if (fs.existsSync(indexPath)) {
        entryPoints.push({ importPath: `${pkgName}/${name}`, filePath: indexPath });
      }
    }
  }

  const extraEntries = [
    { subpath: 'utils', relPath: 'src/utils/index.ts' },
    { subpath: 'rhf', relPath: 'src/rhf/index.ts' },
  ];

  for (const { subpath, relPath } of extraEntries) {
    const filePath = path.join(rootDir, relPath);
    if (fs.existsSync(filePath)) {
      entryPoints.push({ importPath: `${pkgName}/${subpath}`, filePath });
    }
  }

  return entryPoints;
}
