import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/components/*/index.ts', 'src/utils/index.ts', 'src/rhf/index.ts'],
  format: ['esm'],
  dts: false,
  splitting: true,
  clean: true,
  loader: {
    '.png': 'dataurl',
    '.svg': 'dataurl',
  },
  external: [
    'react',
    'react-dom',
    'react-hook-form',
    'next',
    'next/link',
    'next/image',
    '@headlessui/react',
    '@heroicons/react',
    'tailwind-variants',
    'usehooks-ts',
  ],
  esbuildOptions(options) {
    options.banner = {
      js: '"use client";',
    };
  },
});
