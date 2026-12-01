import type { Meta, StoryObj } from '@storybook/react-vite';

import { Card } from '../card';
import { Flex } from '../flex';

import { Text } from './text';
import type { TextVariants } from './text.variants';

const VARIANTS: NonNullable<TextVariants['variant']>[] = [
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'body1',
  'body2',
  'paragraph',
  'caption',
  'label',
  'description',
];

const INTENTS: NonNullable<TextVariants['intent']>[] = ['none', 'muted', 'accent', 'success', 'warning', 'danger', 'info'];

const meta: Meta<typeof Text> = {
  title: 'Primitives/Text',
  component: Text,
  argTypes: {
    variant: { control: 'select', options: VARIANTS },
    intent: { control: 'select', options: INTENTS },
    align: { control: 'inline-radio', options: ['start', 'center', 'end'] },
    mono: { control: 'boolean' },
    truncate: { control: 'boolean' },
    nowrap: { control: 'boolean' },
    children: { control: 'text' },
  },
  args: {
    variant: 'paragraph',
    intent: 'none',
    align: 'start',
    mono: false,
    truncate: false,
    nowrap: false,
    children: 'Пример типографики интерфейса IMS System',
  },
};

export default meta;
type Story = StoryObj<typeof Text>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
};

// 2. Витрина: Вся типографическая шкала, моноширинный режим, оттенки и truncate
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      {/* Блок 1: Шкала размеров и начертаний */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Типографическая шкала (variants)
        </Text>

        <Flex direction="col">
          {VARIANTS.map(v => (
            <Flex key={v} align="baseline" justify="between" gap={4} className="border-theme-base/50 border-b pb-1 last:border-none">
              <Text variant={v} truncate>
                Вариант текста ({v})
              </Text>
              <Text variant="caption" mono className="shrink-0">
                {v}
              </Text>
            </Flex>
          ))}
        </Flex>
      </Card>

      {/* Блок 2: Моноширинный режим (mono: true) */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Моноширинное начертание (mono: true)
        </Text>

        <Flex direction="col" gap={1}>
          <Text variant="h4" mono>
            1 250 490,00 ₽
          </Text>
          <Text variant="paragraph" mono>
            SKU-00492-JT • 140 шт.
          </Text>
          <Text variant="caption" mono>
            a8f91c04-77b2-4e11-90a1
          </Text>
        </Flex>
      </Card>

      {/* Блок 3: Семантические цвета (intent) */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Семантические оттенки (intent)
        </Text>

        <Flex align="center" gap={4} wrap>
          {INTENTS.map(intent => (
            <Text key={intent} variant="label" intent={intent} className="font-medium">
              intent=&quot;{intent}&quot;
            </Text>
          ))}
        </Flex>
      </Card>

      {/* Блок 4: Обрезание длинного текста (truncate) */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Обрезание переполнения (truncate: true)
        </Text>

        <div className="bg-theme-raised max-w-xs rounded-sm border p-2">
          <Text truncate>Очень длинное наименование номенклатуры товара, которое не помещается в узкую колонку таблицы</Text>
        </div>
      </Card>
    </Flex>
  ),
};
