import type { Meta, StoryObj } from '@storybook/react-vite';

import { Card } from '../card';
import { Flex } from '../flex';
import { Grid } from '../grid';
import { Table, TableBody, TableHead, TableHeadCell, TableRow } from '../table';
import { Text } from '../text';

import { Skeleton, SkeletonTableRows, SkeletonText } from './skeleton';

const meta: Meta<typeof Skeleton> = {
  title: 'Feedback/Skeleton',
  component: Skeleton,
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'dark'] },
    shape: { control: 'inline-radio', options: ['rect', 'text', 'circle'] },
    width: { control: 'text' },
    height: { control: 'text' },
  },
  args: {
    variant: 'default',
    shape: 'rect',
    width: '100%',
    height: '48px',
  },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
};

// 2. Витрина: Карточки профилей, текстовые блоки и загрузка таблицы
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      {/* Блок 1: Формы (circle / text / rect) и сборка карточки */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Композиция карточки (circle + SkeletonText + rect)
        </Text>

        <Grid cols={2}>
          <div className="bg-theme-raised rounded-sm border p-3">
            <Flex align="center" gap={2} className="mb-3">
              <Skeleton variant="dark" shape="circle" width={40} height={40} className="shrink-0" />
              <Flex direction="col" gap={1} className="flex-1">
                <Skeleton variant="dark" shape="text" className="w-1/2" />
                <Skeleton variant="dark" shape="text" className="h-2.5 w-1/3" />
              </Flex>
            </Flex>
            <SkeletonText variant="dark" lines={3} />
          </div>

          <div className="bg-theme-sunken rounded-sm border p-3">
            <Flex direction="col">
              <Skeleton variant="default" height={96} />
              <SkeletonText variant="default" lines={2} />
            </Flex>
          </div>
        </Grid>
      </Card>

      {/* Блок 2: Загрузка строк таблицы (SkeletonTableRows) */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Загрузка таблицы (SkeletonTableRows)
        </Text>

        <Table>
          <TableHead>
            <TableRow>
              <TableHeadCell>Предмет</TableHeadCell>
              <TableHeadCell>Регион</TableHeadCell>
              <TableHeadCell align="end">Объём</TableHeadCell>
              <TableHeadCell align="end">Цена (ISK)</TableHeadCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <SkeletonTableRows rows={4} columns={4} variant="dark" />
          </TableBody>
        </Table>
      </Card>
    </Flex>
  ),
};
