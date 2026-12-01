import type { Meta, StoryObj } from '@storybook/react-vite';

import type { SurfaceIntent } from '../../lib/intent.variants';
import type { TailwindColorVariant } from '../../utils';
import { Card } from '../card';
import { Flex } from '../flex';
import { Grid } from '../grid';
import { Icon } from '../icon';
import { Text } from '../text';

import { Badge } from './badge';

const INTENTS: SurfaceIntent[] = ['none', 'muted', 'accent', 'info', 'success', 'warning', 'danger'];
const PALETTE_COLORS: TailwindColorVariant[] = [
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
  'slate',
  'gray',
  'zinc',
  'neutral',
  'stone',
];

const meta: Meta<typeof Badge> = {
  title: 'Primitives/Badge',
  component: Badge,
  argTypes: {
    intent: { control: 'select', options: INTENTS },
    color: { control: 'select', options: [undefined, ...PALETTE_COLORS] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    icon: { control: false },
  },
  args: {
    children: 'Class C3',
    intent: 'info',
    size: 'md',
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

// 1. Интерактивная песочница
export const Playground: Story = {
  tags: ['!dev'],
};

// 2. Компактная витрина: Системные статусы (Solid vs Outline) + Размеры + Палитра Tailwind
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      {/* Блок 1: Семантические интенты (Solid и Outline) */}
      <Card>
        <Text variant="caption" className="font-semibold uppercase">
          Системные статусы (Solid / Outline)
        </Text>
        <Grid cols={4}>
          {INTENTS.map(intent => (
            <Badge key={intent} intent={intent}>
              {intent}
            </Badge>
          ))}
        </Grid>
      </Card>

      {/* Блок 2: Размеры, иконки и кликабельные теги */}
      <Card>
        <Text variant="caption" className="font-semibold uppercase">
          Размеры (sm / md), иконки и кликабельность
        </Text>
        <Grid cols={2}>
          <Badge size="sm" intent="accent">
            12
          </Badge>
          <Badge size="sm" intent="success" icon={<Icon icon="CheckCircleIcon" />}>
            Активно
          </Badge>
          <Badge size="md" intent="warning" icon={<Icon icon="ExclamationCircleIcon" />}>
            Требует проверки
          </Badge>
          <Badge size="md" intent="info" onClick={() => {}}>
            Кликабельный фильтр
          </Badge>
        </Grid>
      </Card>

      {/* Блок 3: Вся палитра Tailwind (для кастомных игровых тегов) */}
      <Card>
        <Text variant="caption" className="font-semibold uppercase">
          Произвольные цвета палитры (prop: color)
        </Text>
        <Grid cols={4}>
          {PALETTE_COLORS.map(color => (
            <Badge key={color} color={color}>
              {color}
            </Badge>
          ))}
        </Grid>
      </Card>
    </Flex>
  ),
};
