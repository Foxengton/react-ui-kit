import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Card } from '../card';
import { Flex } from '../flex';
import { Text } from '../text';

import { Pagination } from './pagination';

const meta: Meta<typeof Pagination> = {
  title: 'Navigation/Pagination',
  component: Pagination,
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    siblingsCount: { control: { type: 'number', min: 0, max: 3 } },
    totalPages: { control: { type: 'number', min: 1, max: 50 } },
    currentPage: { control: false },
    onPageChange: { control: false },
  },
  args: {
    totalPages: 12,
    siblingsCount: 1,
    size: 'md',
  },
};

export default meta;
type Story = StoryObj<typeof Pagination>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => {
    const [page, setPage] = useState(5);

    return (
      <Flex direction="col" align="start">
        <Pagination {...args} currentPage={page} onPageChange={setPage} />
        <Text variant="caption" mono>
          Активная страница: {page} из {args.totalPages}
        </Text>
      </Flex>
    );
  },
};

// 2. Витрина: Умное сворачивание диапазонов, размеры (sm vs md) и siblingsCount
export const Showcase: Story = {
  render: () => {
    const [pageMid, setPageMid] = useState(6);
    const [pageSmall, setPageSmall] = useState(1);

    return (
      <Flex direction="col" gap={4}>
        {/* Блок 1: Интерактивная проверка сворачивания с двумя многоточиями */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Интерактивная навигация (15 страниц)
          </Text>

          <Flex direction="col" align="start">
            <Pagination currentPage={pageMid} totalPages={15} onPageChange={setPageMid} />
            <Text variant="caption" mono>
              Выбрана страница: {pageMid}
            </Text>
          </Flex>
        </Card>

        {/* Блок 2: Размеры (sm / md) и расширенный диапазон соседей */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Размеры (sm vs md) и siblingsCount=2
          </Text>

          <Flex direction="col" align="start" gap={3}>
            <Flex direction="col" align="start" gap={1}>
              <Text variant="caption" mono>
                size=&quot;sm&quot; (28px — для компактных таблиц)
              </Text>
              <Pagination size="sm" currentPage={pageSmall} totalPages={8} onPageChange={setPageSmall} />
            </Flex>

            <Flex direction="col" align="start" gap={1}>
              <Text variant="caption" mono>
                size=&quot;md&quot; + siblingsCount=2
              </Text>
              <Pagination size="md" currentPage={7} totalPages={15} siblingsCount={2} onPageChange={() => {}} />
            </Flex>
          </Flex>
        </Card>
      </Flex>
    );
  },
};
