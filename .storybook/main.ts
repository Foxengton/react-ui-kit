import { fileURLToPath } from 'node:url';

import type { StorybookConfig } from '@storybook/react-vite';
import tailwindcss from '@tailwindcss/vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-vitest', '@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: '@storybook/react-vite',

  async viteFinal(config) {
    config.plugins = config.plugins || [];
    config.plugins.push(tailwindcss());

    config.define = {
      ...config.define,
      process: JSON.stringify({ env: {} }),
    };

    config.resolve = {
      ...config.resolve,
      alias: {
        ...config.resolve?.alias,
        'next/link': fileURLToPath(new URL('./next-link-mock.tsx', import.meta.url)),
        'next/image': fileURLToPath(new URL('./next-image-mock.tsx', import.meta.url)),
      },
    };

    return config;
  },
};

export default config;
