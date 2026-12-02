import '../src/styles/globals.css';

import { Controls, Description, Primary, Stories, Subtitle, Title } from '@storybook/addon-docs/blocks';
import type { Preview } from '@storybook/react-vite';

import { Flex } from '../src/components/flex';
import { Grid } from '../src/components/grid';

if (typeof window !== 'undefined' && typeof window.process === 'undefined') {
  Object.assign(window, { process: { env: {} } });
}

const preview: Preview = {
  tags: ['autodocs'],
  decorators: [
    (Story, context) => {
      return (
        <Grid cols={2} gap={0}>
          <Flex direction="col" data-theme="dark" align="center" justify="center" className="bg-theme-sunken text-theme-primary overflow-auto p-4">
            <Story />
          </Flex>
          <Flex direction="col" data-theme="light" align="center" justify="center" className="bg-theme-sunken text-theme-primary overflow-auto p-4">
            <Story />
          </Flex>
        </Grid>
      );
    },
  ],
  parameters: {
    layout: 'fullscreen',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    options: {
      storySort: {
        order: ['Primitives', 'Layout', 'Actions', 'Forms', 'Navigation', 'Data Display', 'Overlays', 'Feedback'],
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo',
    },
    docs: {
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Description />
          <Primary />
          <Controls />
          <Stories includePrimary={false} />
        </>
      ),
    },
  },
};

export default preview;
