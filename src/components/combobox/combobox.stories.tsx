import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Card } from '../card';
import { ComboboxField } from '../field';
import { Flex } from '../flex';
import { Grid } from '../grid';
import { Text } from '../text';

import { Combobox } from './combobox';

interface MarketItem {
  id: number;
  name: string;
  category: string;
}

const SAMPLE_ITEMS: MarketItem[] = [
  { id: 34, name: 'Tritanium', category: 'Минералы' },
  { id: 35, name: 'Pyerite', category: 'Минералы' },
  { id: 36, name: 'Mexallon', category: 'Минералы' },
  { id: 37, name: 'Isogen', category: 'Минералы' },
  { id: 38, name: 'Nocxium', category: 'Минералы' },
  { id: 39, name: 'Zydrine', category: 'Минералы' },
  { id: 40, name: 'Megacyte', category: 'Минералы' },
  { id: 11399, name: 'Morphite', category: 'Редкие руды' },
];

// Генерация 2000 элементов для проверки отсутствия лагов
const LARGE_DATASET = Array.from({ length: 2000 }, (_, i) => `Предмет сектора #${i + 1} (ID-${10000 + i})`);

const meta: Meta<typeof Combobox<MarketItem>> = {
  title: 'Forms/Combobox',
  component: Combobox,
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'dark'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    invalid: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
  args: {
    variant: 'default',
    size: 'md',
    disabled: false,
    invalid: false,
    placeholder: 'Начните вводить название...',
  },
};

export default meta;
type Story = StoryObj<typeof Combobox<MarketItem>>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: ({ defaultValue: _defaultValue, ...args }) => {
    const [selected, setSelected] = useState<MarketItem | undefined>(SAMPLE_ITEMS[0]);

    return (
      <div className="w-72">
        <Combobox<MarketItem>
          {...args}
          multiple={false}
          options={SAMPLE_ITEMS}
          value={selected}
          onChange={setSelected}
          displayValue={item => item.name}
          filter={(item, q) => item.name.toLowerCase().includes(q.toLowerCase()) || item.category.toLowerCase().includes(q.toLowerCase())}
        />
      </div>
    );
  },
};

// 2. Витрина: Поиск, множественный выбор, большой список (2000 шт.) и FieldBuilder
export const Showcase: Story = {
  render: () => {
    const [item, setItem] = useState<MarketItem | undefined>(undefined);
    const [multiItems, setMultiItems] = useState<MarketItem[]>([SAMPLE_ITEMS[0], SAMPLE_ITEMS[2]]);
    const [heavyItem, setHeavyItem] = useState<string | undefined>(undefined);

    return (
      <Flex direction="col" gap={4}>
        {/* Блок 1: Одиночный и множественный поиск */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Одиночный и множественный поиск (default / dark)
          </Text>

          <Grid cols={2}>
            <Combobox<MarketItem>
              variant="default"
              options={SAMPLE_ITEMS}
              value={item}
              onChange={setItem}
              placeholder="Поиск ресурса..."
              displayValue={i => i.name}
              filter={(i, q) => i.name.toLowerCase().includes(q.toLowerCase())}
            />

            <Combobox<MarketItem>
              variant="dark"
              multiple
              options={SAMPLE_ITEMS}
              value={multiItems}
              onChange={setMultiItems}
              placeholder="Множественный выбор..."
              displayValue={i => i.name}
              filter={(i, q) => i.name.toLowerCase().includes(q.toLowerCase())}
            />
          </Grid>
        </Card>

        {/* Блок 2: Проверка производительности на 2000 записях */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Тест производительности (2 000 записей + лимит рендера 50)
          </Text>

          <Combobox<string>
            options={LARGE_DATASET}
            value={heavyItem}
            onChange={setHeavyItem}
            placeholder="Введите номер или ID (например: 1450)..."
          />
        </Card>

        {/* Блок 3: Размеры и ошибка в FieldBuilder */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Размеры (sm → lg) и ошибка в FieldBuilder
          </Text>

          <Grid cols={2}>
            <Flex direction="col">
              <Combobox size="sm" options={['Вариант 1', 'Вариант 2']} defaultValue="Вариант 1" />
              <Combobox size="md" options={['Вариант 1', 'Вариант 2']} defaultValue="Вариант 2" />
              <Combobox size="lg" options={['Вариант 1', 'Вариант 2']} placeholder="Крупный размер..." />
            </Flex>

            <ComboboxField
              options={SAMPLE_ITEMS}
              placeholder="Ничего не выбрано..."
              displayValue={i => i.name}
              label="Выбор локации"
              required
              errors={['Укажите существующую локацию']}
            />
          </Grid>
        </Card>
      </Flex>
    );
  },
};
