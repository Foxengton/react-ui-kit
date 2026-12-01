import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from '../badge';
import { Card } from '../card';
import { Flex } from '../flex';
import { Icon } from '../icon';
import { Text } from '../text';

import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';

const meta: Meta<typeof Tabs> = {
  title: 'Navigation/Tabs',
  component: Tabs,
  argTypes: {
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
    fullWidth: { control: 'boolean' },
    defaultValue: { control: false },
    value: { control: false },
    onValueChange: { control: false },
    children: { control: false },
  },
  args: {
    orientation: 'horizontal',
    fullWidth: false,
    defaultValue: 'orders',
  },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="orders" icon={<Icon icon="ChartBarIcon" size="sm" />}>
          Ордера
        </TabsTrigger>
        <TabsTrigger
          value="history"
          badge={
            <Badge size="sm" intent="accent">
              12
            </Badge>
          }
        >
          История
        </TabsTrigger>
        <TabsTrigger value="analytics" disabled>
          Аналитика
        </TabsTrigger>
      </TabsList>

      <TabsContent value="orders" as={Card}>
        <Text variant="h5">Активные рыночные ордера</Text>
        <Text variant="caption">Содержимое первой вкладки.</Text>
      </TabsContent>

      <TabsContent value="history" as={Card}>
        <Text variant="h5">История сделок</Text>
        <Text variant="caption">Содержимое второй вкладки с бейджем.</Text>
      </TabsContent>
    </Tabs>
  ),
};

// 2. Витрина: Горизонтальные, склеенные (attached), fullWidth и вертикальные вкладки
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      {/* Блок 1: Горизонтальные вкладки (раздельные и склеенные attached) */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Горизонтальные вкладки (обычные и attached)
        </Text>

        <Tabs defaultValue="buy">
          <TabsList size="sm" attached>
            <TabsTrigger value="buy" icon={<Icon icon="ArrowDownTrayIcon" size="sm" />}>
              Покупка
            </TabsTrigger>
            <TabsTrigger value="sell" icon={<Icon icon="ArrowUpTrayIcon" size="sm" />}>
              Продажа
            </TabsTrigger>
            <TabsTrigger
              value="contracts"
              badge={
                <Badge size="sm" intent="info">
                  4
                </Badge>
              }
            >
              Контракты
            </TabsTrigger>
            <TabsTrigger value="archive" disabled>
              Архив
            </TabsTrigger>
          </TabsList>

          <TabsContent value="buy" className="bg-theme-raised rounded-sm border p-3">
            <Text>Список ордеров на покупку (Buy Orders).</Text>
          </TabsContent>
          <TabsContent value="sell" className="bg-theme-raised rounded-sm border p-3">
            <Text>Список ордеров на продажу (Sell Orders).</Text>
          </TabsContent>
          <TabsContent value="contracts" className="bg-theme-raised rounded-sm border p-3">
            <Text>Активные персональные и корпоративные контракты.</Text>
          </TabsContent>
        </Tabs>
      </Card>

      {/* Блок 2: Растянутые на всю ширину (fullWidth) */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Растянутые вкладки (fullWidth)
        </Text>

        <Tabs defaultValue="day" fullWidth>
          <TabsList size="sm" attached>
            <TabsTrigger value="day">24 часа</TabsTrigger>
            <TabsTrigger value="week">7 дней</TabsTrigger>
            <TabsTrigger value="month">30 дней</TabsTrigger>
          </TabsList>

          <TabsContent value="day" className="bg-theme-raised rounded-sm border p-3">
            <Text variant="caption" mono>
              Статистика за последние 24 часа.
            </Text>
          </TabsContent>
          <TabsContent value="week" className="bg-theme-raised rounded-sm border p-3">
            <Text variant="caption" mono>
              Статистика за последние 7 дней.
            </Text>
          </TabsContent>
          <TabsContent value="month" className="bg-theme-raised rounded-sm border p-3">
            <Text variant="caption" mono>
              Статистика за последние 30 дней.
            </Text>
          </TabsContent>
        </Tabs>
      </Card>

      {/* Блок 3: Вертикальная ориентация (orientation: vertical) */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Вертикальные вкладки (orientation: vertical)
        </Text>

        <Tabs orientation="vertical" defaultValue="general">
          <TabsList size="sm">
            <TabsTrigger value="general" icon={<Icon icon="Cog6ToothIcon" size="sm" />}>
              Основные
            </TabsTrigger>
            <TabsTrigger value="notifications" icon={<Icon icon="BellIcon" size="sm" />}>
              Уведомления
            </TabsTrigger>
            <TabsTrigger value="security" icon={<Icon icon="ShieldCheckIcon" size="sm" />}>
              Безопасность
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general">
            <Text variant="h5">Основные настройки</Text>
            <Text variant="caption">Параметры отображения таблиц и валюты по умолчанию.</Text>
          </TabsContent>
          <TabsContent value="notifications">
            <Text variant="h5">Уведомления о перебитых ордерах</Text>
            <Text variant="caption">Настройка звуковых и всплывающих оповещений.</Text>
          </TabsContent>
          <TabsContent value="security">
            <Text variant="h5">Сессии и ключи API</Text>
            <Text variant="caption">Управление активными токенами доступа.</Text>
          </TabsContent>
        </Tabs>
      </Card>
    </Flex>
  ),
};
