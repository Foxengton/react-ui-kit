import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../button';
import { Card } from '../card';
import { Flex } from '../flex';
import { Text } from '../text';

import { Container } from './container';

const MAX_WIDTHS = ['sm', 'md', 'lg', 'xl', '2xl', 'full'] as const;

const meta: Meta<typeof Container> = {
  title: 'Layout/Container',
  component: Container,
  argTypes: {
    maxWidth: { control: 'select', options: MAX_WIDTHS },
    disableGutters: { control: 'boolean' },
    theme: { control: 'inline-radio', options: [undefined, 'light', 'dark'] },
    children: { control: false },
  },
  args: {
    maxWidth: 'lg',
    disableGutters: false,
  },
};

export default meta;
type Story = StoryObj<typeof Container>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => (
    <div className="bg-theme-sunken w-full py-4">
      <Container {...args}>
        <Card>
          <Text variant="h4">Центрирующий контейнер (maxWidth: {args.maxWidth})</Text>
          <Text variant="caption">Автоматически центрирует контент по горизонтали и добавляет адаптивные боковые поля (px-1 → px-4).</Text>
        </Card>
      </Container>
    </div>
  ),
};

// 2. Витрина: Шкала ширины и локальные островки тем (theme="dark" / "light")
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      {/* Блок 1: Сравнение ограничений ширины */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Ограничения максимальной ширины (sm → full)
        </Text>

        <Flex direction="col">
          {(['sm', 'md', 'lg', 'xl'] as const).map(size => (
            <Container key={size} maxWidth={size} className="bg-theme-raised rounded-sm border py-1.5 text-center">
              <Text variant="caption" mono>
                maxWidth=&quot;{size}&quot;
              </Text>
            </Container>
          ))}
        </Flex>
      </Card>

      {/* Блок 2: Локальное переопределение темы на островке */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Локальные островки тем (prop: theme=&quot;dark&quot; / &quot;light&quot;)
        </Text>

        <Flex direction="col" gap={2}>
          <Container theme="dark" maxWidth="md" className="bg-theme-sunken rounded-sm border p-3">
            <Flex align="center" justify="between">
              <div>
                <Text variant="h5">Принудительный тёмный блок (theme=&quot;dark&quot;)</Text>
                <Text variant="caption">Работает независимо от текущей темы страницы.</Text>
              </div>
              <Button size="sm">Действие</Button>
            </Flex>
          </Container>

          <Container theme="light" maxWidth="md" className="bg-theme-sunken rounded-sm border p-3">
            <Flex align="center" justify="between">
              <div>
                <Text variant="h5">Принудительный светлый блок (theme=&quot;light&quot;)</Text>
                <Text variant="caption">Удобно для контрастных баннеров или карточек.</Text>
              </div>
              <Button size="sm">Действие</Button>
            </Flex>
          </Container>
        </Flex>
      </Card>
    </Flex>
  ),
};
