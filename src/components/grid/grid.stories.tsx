import type { Meta, StoryObj } from '@storybook/react-vite';

import { Card } from '../card';
import { Flex } from '../flex';
import { Text } from '../text';

import { Grid, GridItem } from './grid';

const meta: Meta<typeof Grid> = {
  title: 'Layout/Grid',
  component: Grid,
  argTypes: {
    cols: { control: 'select', options: [1, 2, 3, 4, 6, 8, 12] },
    gap: { control: 'inline-radio', options: [0, 1, 2, 3, 4, 5] },
    children: { control: false },
  },
  args: {
    cols: 3,
    gap: 2,
  },
};

export default meta;
type Story = StoryObj<typeof Grid>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => (
    <Grid {...args}>
      {Array.from({ length: 6 }, (_, i) => (
        <Card key={i} className="text-center">
          <Text variant="caption" mono>
            Ячейка #{i + 1}
          </Text>
        </Card>
      ))}
    </Grid>
  ),
};

// 2. Витрина: Адаптивная сетка и объединение колонок (GridItem span)
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      {/* Блок 1: Адаптивная сетка (1 -> 2 -> 4 колонки) */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Адаптивная сетка (cols=&#123;&#123; base: 1, sm: 2, lg: 4 &#125;&#125;)
        </Text>

        <Grid cols={{ base: 1, sm: 2, lg: 4 }}>
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="bg-theme-raised rounded-sm border p-3 text-center">
              <Text variant="caption" mono>
                Карточка #{i + 1}
              </Text>
            </div>
          ))}
        </Grid>
      </Card>

      {/* Блок 2: 12-колоночная сетка с GridItem (span) */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          12-колоночная сетка и объединение ячеек (GridItem span)
        </Text>

        <Grid cols={12}>
          <GridItem span={{ base: 12, md: 8 }}>
            <div className="bg-theme-raised rounded-sm border p-3">
              <Text variant="h5">Основная рабочая область (span: 8)</Text>
              <Text variant="caption">Таблица ордеров или калькулятор.</Text>
            </div>
          </GridItem>

          <GridItem span={{ base: 12, md: 4 }}>
            <div className="bg-theme-raised rounded-sm border p-3">
              <Text variant="h5">Сводка (span: 4)</Text>
              <Text variant="caption">Итоговые расчёты и фильтры.</Text>
            </div>
          </GridItem>

          <GridItem span="full">
            <div className="bg-theme-sunken rounded-sm border p-2 text-center">
              <Text variant="caption" mono>
                Нижняя панель на всю ширину (span=&quot;full&quot;)
              </Text>
            </div>
          </GridItem>
        </Grid>
      </Card>
    </Flex>
  ),
};
