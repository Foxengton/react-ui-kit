import type { Meta, StoryObj } from '@storybook/react-vite';

import { Card } from '../card';
import { Flex } from '../flex';
import { Text } from '../text';

import { Icon, type IconName } from './icon';
import type { IconVariants } from './icon.variants';

const SIZES: NonNullable<IconVariants['size']>[] = ['sm', 'md', 'lg'];
const INTENTS: NonNullable<IconVariants['intent']>[] = ['none', 'muted', 'accent', 'success', 'warning', 'danger', 'info'];

const SAMPLE_ICONS: IconName[] = [
  'HomeIcon',
  'CalculatorIcon',
  'ChartBarIcon',
  'MagnifyingGlassIcon',
  'FunnelIcon',
  'PlusIcon',
  'PencilIcon',
  'TrashIcon',
  'ArrowPathIcon',
  'Cog6ToothIcon',
  'BellIcon',
  'CheckCircleIcon',
  'ExclamationTriangleIcon',
  'XCircleIcon',
];

const meta: Meta<typeof Icon> = {
  title: 'Primitives/Icon',
  component: Icon,
  argTypes: {
    icon: { control: 'select', options: SAMPLE_ICONS },
    size: { control: 'inline-radio', options: SIZES },
    intent: { control: 'select', options: INTENTS },
    outline: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    icon: 'ChartBarIcon',
    size: 'md',
    intent: 'none',
    outline: false,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Icon>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
};

// 2. Витрина: Размеры (Solid vs Outline), семантические цвета и популярные иконки
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      {/* Блок 1: Шкала размеров (sm -> lg) в режимах Solid и Outline */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Размеры (sm / md / lg) и режимы Solid vs Outline
        </Text>

        <Flex align="center" justify="center" gap={6} wrap>
          {SIZES.map(size => (
            <Flex key={size} direction="col" align="center" gap={1}>
              <Flex align="center" justify="center">
                <Icon icon="Cog6ToothIcon" size={size} />
                <Icon icon="Cog6ToothIcon" size={size} outline />
              </Flex>
              <Text variant="caption" mono>
                {size}
              </Text>
            </Flex>
          ))}

          <Flex direction="col" align="center" gap={1} className="ml-4">
            <Icon icon="Cog6ToothIcon" size="md" disabled />
            <Text variant="caption" mono>
              disabled
            </Text>
          </Flex>
        </Flex>
      </Card>

      {/* Блок 2: Семантические цвета (intent) */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Семантические оттенки (intent)
        </Text>

        <Flex align="center" justify="center" gap={4} wrap>
          {INTENTS.map(intent => (
            <Flex key={intent} direction="col" align="center" justify="center" gap={1}>
              <Icon icon="CheckCircleIcon" size="md" intent={intent} />
              <Text variant="caption" mono>
                {intent}
              </Text>
            </Flex>
          ))}
        </Flex>
      </Card>

      {/* Блок 3: Набор часто используемых иконок проекта */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Примеры иконок из библиотеки
        </Text>

        <Flex align="center" justify="center" gap={2} wrap>
          {SAMPLE_ICONS.map(name => (
            <Flex key={name} align="center" justify="center" gap={1} className="bg-theme-raised rounded-sm border px-2 py-1">
              <Icon icon={name} size="sm" />
              <Text variant="caption" mono>
                {name}
              </Text>
            </Flex>
          ))}
        </Flex>
      </Card>
    </Flex>
  ),
};
