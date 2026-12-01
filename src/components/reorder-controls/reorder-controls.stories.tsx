import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Card } from '../card';
import { Flex } from '../flex';
import { Grid } from '../grid';
import { Text } from '../text';

import { moveArrayItem, ReorderControls } from './reorder-controls';

const meta: Meta<typeof ReorderControls> = {
  title: 'Navigation/ReorderControls',
  component: ReorderControls,
  argTypes: {
    orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    index: { control: { type: 'number', min: 0, max: 10 } },
    total: { control: { type: 'number', min: 1, max: 10 } },
    disabled: { control: 'boolean' },
    onMove: { action: 'moved' },
  },
  args: {
    orientation: 'vertical',
    size: 'sm',
    index: 1,
    total: 4,
    disabled: false,
    onMove: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof ReorderControls>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
};

// 2. Витрина: Вертикальные списки, горизонтальные вкладки, размеры и состояния
export const Showcase: Story = {
  render: () => {
    const [items, setItems] = useState([
      'Первый этап: Подготовка',
      'Второй этап: Основное действие',
      'Третий этап: Проверка условий',
      'Четвёртый этап: Награда',
    ]);

    const [tabs, setTabs] = useState(['Обзор', 'Характеристики', 'Лор', 'Заметки']);

    return (
      <Flex direction="col" gap={4}>
        {/* Блок 1: Интерактивные примеры (вертикальный список и горизонтальные вкладки) */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Ориентация (vertical vs horizontal) и интерактивная сортировка
          </Text>

          <Grid cols={2}>
            <Flex direction="col" gap={2}>
              <Text variant="caption">Вертикальный список:</Text>
              <Flex direction="col" gap={1}>
                {items.map((item, idx) => (
                  <Flex
                    key={item}
                    align="center"
                    justify="between"
                    gap={2}
                    className="border-theme-base bg-theme-sunken rounded-md border px-2.5 py-1.5"
                  >
                    <Text variant="body2" truncate>
                      {item}
                    </Text>
                    <ReorderControls index={idx} total={items.length} onMove={(from, to) => setItems(prev => moveArrayItem(prev, from, to))} />
                  </Flex>
                ))}
              </Flex>
            </Flex>

            <Flex direction="col" gap={2}>
              <Text variant="caption">Горизонтальные элементы (вкладки):</Text>
              <Flex gap={2} wrap>
                {tabs.map((tab, idx) => (
                  <Flex key={tab} align="center" gap={1} className="border-theme-base bg-theme-sunken rounded-md border py-1 pr-1 pl-2.5">
                    <Text variant="body2">{tab}</Text>
                    <ReorderControls
                      orientation="horizontal"
                      index={idx}
                      total={tabs.length}
                      onMove={(from, to) => setTabs(prev => moveArrayItem(prev, from, to))}
                    />
                  </Flex>
                ))}
              </Flex>
            </Flex>
          </Grid>
        </Card>

        {/* Блок 2: Размеры (sm / md) и заблокированное состояние */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Размеры (sm vs md) и заблокированное состояние
          </Text>

          <Grid cols={2}>
            <Flex align="center" gap={6}>
              {(['sm', 'md'] as const).map(s => (
                <Flex key={s} direction="col" align="center" gap={1}>
                  <ReorderControls size={s} index={1} total={3} onMove={() => {}} />
                  <Text variant="caption" intent="muted">
                    Size {s}
                  </Text>
                </Flex>
              ))}
            </Flex>

            <Flex align="center" justify="between" className="border-theme-base bg-theme-sunken rounded-md border px-2.5 py-1.5">
              <Text variant="body2" intent="muted">
                Режим чтения (disabled)
              </Text>
              <ReorderControls index={1} total={3} disabled onMove={() => {}} />
            </Flex>
          </Grid>
        </Card>
      </Flex>
    );
  },
};
