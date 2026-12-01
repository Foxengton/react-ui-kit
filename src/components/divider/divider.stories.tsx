import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from '../badge';
import { Button } from '../button';
import { Card } from '../card';
import { Flex } from '../flex';
import { IconButton } from '../icon-button';
import { Text } from '../text';

import { Divider } from './divider';

const meta: Meta<typeof Divider> = {
  title: 'Layout/Divider',
  component: Divider,
  argTypes: {
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
    spacing: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
    tone: { control: 'inline-radio', options: ['default', 'subtle', 'accent'] },
    children: { control: 'text' },
  },
  args: {
    orientation: 'horizontal',
    spacing: 'md',
    tone: 'default',
  },
};

export default meta;
type Story = StoryObj<typeof Divider>;

// 1. Интерактивная песочница (отображается только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => (
    <Flex
      direction={args.orientation === 'vertical' ? 'row' : 'col'}
      align="center"
      justify="center"
      className={args.orientation === 'vertical' ? 'h-16' : 'w-full'}
    >
      <Text variant="caption">Элемент А</Text>
      <Divider {...args} />
      <Text variant="caption">Элемент Б</Text>
    </Flex>
  ),
};

// 2. Витрина реальных сценариев
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      {/* Блок 1: Горизонтальные разделители и подписи */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Горизонтальные разделители и подписи
        </Text>

        <Flex direction="col">
          <Text>Верхний блок информации в карточке</Text>
          <Divider spacing="md" />
          <Text>Нижний блок после стандартного разделителя (tone: default)</Text>
          <Divider spacing="md" tone="subtle" />
          <Text variant="caption">Приглушённый разделитель (tone: subtle)</Text>
          <Divider spacing="md">Секция 2</Divider>
          <Text>Блок с текстовой отбивкой по центру</Text>
          <Divider spacing="md" tone="accent">
            <Badge size="sm" intent="accent">
              Новые события
            </Badge>
          </Divider>
        </Flex>
      </Card>

      {/* Блок 2: Вертикальный разделитель в тулбаре */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Вертикальный разделитель в панели инструментов
        </Text>

        <Flex align="center" justify="center" className="bg-theme-raised rounded-sm border px-2 py-1.5">
          <IconButton icon="PlusIcon" size="sm" title="Добавить" />
          <IconButton icon="PencilIcon" size="sm" title="Редактировать" />
          <Divider orientation="vertical" spacing="sm" />
          <Button variant="secondary" size="sm">
            Фильтры
          </Button>
          <Button variant="ghost" size="sm">
            Сбросить
          </Button>
          <Divider orientation="vertical" spacing="sm" tone="accent" />
          <Text variant="caption" mono>
            142 записи
          </Text>
        </Flex>
      </Card>
    </Flex>
  ),
};
