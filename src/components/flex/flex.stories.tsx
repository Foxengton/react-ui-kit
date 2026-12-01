import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from '../badge';
import { Button } from '../button';
import { Card } from '../card';
import { Text } from '../text';

import { Flex } from './flex';

const ALIGN_OPTIONS = [
  'start',
  'center',
  'end',
  'center-start',
  'center-between',
  'center-end',
  'start-stretch',
  'start-between',
  'baseline-between',
] as const;

const meta: Meta<typeof Flex> = {
  title: 'Layout/Flex',
  component: Flex,
  argTypes: {
    direction: { control: 'inline-radio', options: ['row', 'col', 'row-reverse', 'col-reverse'] },
    align: { control: 'select', options: ALIGN_OPTIONS },
    gap: { control: 'inline-radio', options: [0, 1, 2, 3, 4, 5] },
    wrap: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    children: { control: false },
  },
  args: {
    direction: 'row',
    align: 'center',
    justify: 'between',
    gap: 2,
    wrap: false,
    fullWidth: true,
  },
};

export default meta;
type Story = StoryObj<typeof Flex>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => (
    <Card>
      <Flex {...args} className="bg-theme-sunken min-h-20 rounded-sm border p-2">
        <Badge intent="accent">Элемент 1</Badge>
        <Badge intent="info">Элемент 2</Badge>
        <Badge intent="success">Элемент 3</Badge>
      </Flex>
    </Card>
  ),
};

// 2. Витрина: Типовые паттерны раскладки (шапка карточки, стек, перенос)
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      {/* Паттерн 1: Шапка карточки (center-between) */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Шапка с действиями (align=&quot;center-between&quot;)
        </Text>

        <Flex align="center" justify="between" className="bg-theme-raised rounded-sm border p-2">
          <Flex align="center" justify="center">
            <Text variant="h5">Заголовок секции</Text>
            <Badge size="sm" intent="accent">
              Active
            </Badge>
          </Flex>
          <Button size="sm">Действие</Button>
        </Flex>
      </Card>

      {/* Паттерн 2: Вертикальный стек (direction="col") и перенос (wrap) */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Перенос элементов (wrap: true)
        </Text>

        <Flex wrap gap={1} className="max-w-md rounded-sm border p-2">
          {Array.from({ length: 10 }, (_, i) => (
            <Badge key={i} size="sm">
              Тег #{i + 1}
            </Badge>
          ))}
        </Flex>
      </Card>
    </Flex>
  ),
};
