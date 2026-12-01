import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from '../badge';
import { Button } from '../button';
import { Card } from '../card';
import { Flex } from '../flex';
import { Icon } from '../icon';
import { IconButton } from '../icon-button';
import { Text } from '../text';

import { Tooltip } from './tooltip';

const meta: Meta<typeof Tooltip> = {
  title: 'Overlays/Tooltip',
  component: Tooltip,
  argTypes: {
    side: { control: 'inline-radio', options: ['top', 'bottom', 'left', 'right'] },
    delay: { control: { type: 'number', min: 0, max: 1000, step: 50 } },
    disabled: { control: 'boolean' },
    content: { control: 'text' },
    children: { control: false },
  },
  args: {
    side: 'top',
    delay: 150,
    disabled: false,
    content: 'Обновить рыночные котировки',
  },
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => (
    <Flex align="center" justify="center" className="py-8">
      <Tooltip {...args}>
        <IconButton variant="secondary" icon="ArrowPathIcon" />
      </Tooltip>
    </Flex>
  ),
};

// 2. Витрина: Все 4 стороны (top / bottom / left / right), кнопки-иконки и бейджи
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      {/* Блок 1: Направления (top / bottom / left / right) */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Позиционирование (side: top / bottom / left / right)
        </Text>

        <Flex align="center" justify="center" gap={4} wrap className="py-4">
          {(['top', 'bottom', 'left', 'right'] as const).map(side => (
            <Tooltip key={side} side={side} delay={0} content={`Подсказка со стороны ${side}`}>
              <Button variant="secondary" size="sm">
                Side: {side}
              </Button>
            </Tooltip>
          ))}
        </Flex>
      </Card>

      {/* Блок 2: Практическое применение на IconButton и Badge */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          На кнопках-иконках, бейджах и с кастомным JSX-контентом
        </Text>

        <Flex align="center" justify="center" gap={4} wrap>
          <Tooltip content="Синхронизировать данные (Ctrl+R)">
            <IconButton variant="secondary" size="sm" icon="ArrowPathIcon" />
          </Tooltip>

          <Tooltip content="Удалить выбранную позицию">
            <IconButton variant="ghost" size="sm" icon="TrashIcon" />
          </Tooltip>

          <Tooltip
            content={
              <Flex direction="col" gap={1}>
                <Text variant="caption" className="font-semibold">
                  Статус шлюза: Активен
                </Text>
                <Text variant="caption" mono>
                  Пинг: 24 ms • Jita
                </Text>
              </Flex>
            }
          >
            <Badge intent="success" className="cursor-help">
              ESI Online
            </Badge>
          </Tooltip>

          <Tooltip content="Подсказка рядом с иконкой информации">
            <span className="text-theme-muted inline-flex cursor-help items-center gap-1 text-sm">
              <span>Налог брокера</span>
              <Icon icon="InformationCircleIcon" size="sm" />
            </span>
          </Tooltip>
        </Flex>
      </Card>
    </Flex>
  ),
};
