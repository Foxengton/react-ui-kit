import type { Meta, StoryObj } from '@storybook/react-vite';
import { Fragment } from 'react';

import { Badge } from '../badge';
import { Card } from '../card';
import { Flex } from '../flex';
import { Text } from '../text';

import { Table, TableCell, TableRow } from './table';
import { TableActionItem, TableActions } from './table-actions';
import { TableBuilder, type TableBuilderHeaderColumn } from './table-builder';

interface MarketOrder {
  id: number;
  item: string;
  region: string;
  quantity: number;
  price: number;
  margin: number;
  children?: { id: number; item: string; quantity: number; price: number; depth: 80 | 60 | 40 }[];
}

const SAMPLE_ORDERS: MarketOrder[] = [
  {
    id: 1,
    item: 'Tritanium',
    region: 'The Forge',
    quantity: 250000,
    price: 4.15,
    margin: 14.2,
    children: [
      { id: 11, item: '↳ Закупка в Jita IV-4', quantity: 150000, price: 4.1, depth: 80 },
      { id: 12, item: '↳ Закупка в Perimeter', quantity: 100000, price: 4.22, depth: 60 },
    ],
  },
  {
    id: 2,
    item: 'Pyerite',
    region: 'Domain',
    quantity: 84000,
    price: 18.9,
    margin: -3.5,
  },
  {
    id: 3,
    item: 'Morphite',
    region: 'Sinq Laison',
    quantity: 1200,
    price: 24500.0,
    margin: 28.4,
  },
];

const COLUMNS: TableBuilderHeaderColumn[] = [
  { id: 'item', title: 'Предмет' },
  { id: 'region', title: 'Регион' },
  { id: 'qty', title: 'Объём', align: 'end' },
  { id: 'price', title: 'Цена (ISK)', align: 'end' },
  { id: 'margin', title: 'Маржа', align: 'end' },
  { id: 'actions', title: '', align: 'center', className: 'w-10' },
];

const meta: Meta<typeof Table> = {
  title: 'Data Display/Table',
  component: Table,
  argTypes: {
    variant: { control: 'inline-radio', options: ['light', 'default', 'dark'] },
    stickyHeader: { control: 'boolean' },
    children: { control: false },
  },
  args: {
    variant: 'light',
    stickyHeader: false,
  },
};

export default meta;
type Story = StoryObj<typeof Table>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => (
    <TableBuilder<MarketOrder> {...args} columns={COLUMNS} data={SAMPLE_ORDERS}>
      {row => (
        <Fragment key={row.id}>
          <TableRow depth={100}>
            <TableCell className="font-medium">{row.item}</TableCell>
            <TableCell align="center">
              <Badge size="sm">{row.region}</Badge>
            </TableCell>
            <TableCell align="end" mono>
              {row.quantity.toLocaleString('ru-RU')}
            </TableCell>
            <TableCell align="end" mono>
              {row.price.toFixed(2)}
            </TableCell>
            <TableCell align="end" mono intent={row.margin >= 0 ? 'success' : 'danger'}>
              {row.margin > 0 ? `+${row.margin}%` : `${row.margin}%`}
            </TableCell>
            <TableCell align="center">
              <TableActions>
                <TableActionItem icon="PencilIcon">Изменить</TableActionItem>
                <TableActionItem icon="TrashIcon" intent="danger">
                  Удалить
                </TableActionItem>
              </TableActions>
            </TableCell>
          </TableRow>

          {row.children?.map(sub => (
            <TableRow key={sub.id} depth={sub.depth}>
              <TableCell colSpan={2} className="text-theme-muted pl-4 text-xs">
                {sub.item}
              </TableCell>
              <TableCell align="end" mono className="text-xs">
                {sub.quantity.toLocaleString('ru-RU')}
              </TableCell>
              <TableCell align="end" mono className="text-xs">
                {sub.price.toFixed(2)}
              </TableCell>
              <TableCell colSpan={2} />
            </TableRow>
          ))}
        </Fragment>
      )}
    </TableBuilder>
  ),
};

// 2. Витрина: Вложенность (depth), TableActions и пустое состояние (emptyState)
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      {/* Блок 1: Древовидная таблица с уровнями глубины (depth) и TableActions */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Древовидная таблица (depth: 100 / 80 / 60), mono-колонки и TableActions
        </Text>

        <TableBuilder<MarketOrder> variant="light" columns={COLUMNS} data={SAMPLE_ORDERS}>
          {row => (
            <Fragment key={row.id}>
              <TableRow depth={100}>
                <TableCell className="font-medium">{row.item}</TableCell>
                <TableCell align="center">
                  <Badge size="sm">{row.region}</Badge>
                </TableCell>
                <TableCell align="end" mono>
                  {row.quantity.toLocaleString('ru-RU')}
                </TableCell>
                <TableCell align="end" mono>
                  {row.price.toFixed(2)}
                </TableCell>
                <TableCell align="end" mono intent={row.margin >= 0 ? 'success' : 'danger'}>
                  {row.margin > 0 ? `+${row.margin}%` : `${row.margin}%`}
                </TableCell>
                <TableCell align="center">
                  <TableActions>
                    <TableActionItem icon="ArrowPathIcon">Обновить</TableActionItem>
                    <TableActionItem icon="TrashIcon" intent="danger">
                      Удалить
                    </TableActionItem>
                  </TableActions>
                </TableCell>
              </TableRow>

              {row.children?.map(sub => (
                <TableRow key={sub.id} depth={sub.depth}>
                  <TableCell colSpan={2} className="text-theme-muted pl-4 text-xs">
                    {sub.item}
                  </TableCell>
                  <TableCell align="end" mono className="text-xs">
                    {sub.quantity.toLocaleString('ru-RU')}
                  </TableCell>
                  <TableCell align="end" mono className="text-xs">
                    {sub.price.toFixed(2)}
                  </TableCell>
                  <TableCell colSpan={2} />
                </TableRow>
              ))}
            </Fragment>
          )}
        </TableBuilder>
      </Card>

      {/* Блок 2: Пустая таблица (emptyState) в варианте dark */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Пустое состояние (emptyState) и variant=&quot;dark&quot;
        </Text>

        <TableBuilder<MarketOrder> variant="dark" columns={COLUMNS} data={[]} emptyState="По выбранным фильтрам ордеров не найдено">
          {() => null}
        </TableBuilder>
      </Card>
    </Flex>
  ),
};
