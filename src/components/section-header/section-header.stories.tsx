import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from '../badge';
import { Button } from '../button';
import { Card } from '../card';
import { Flex } from '../flex';
import { Icon } from '../icon';
import { IconButton } from '../icon-button';
import { Text } from '../text';

import { SectionHeader } from './section-header';

const meta: Meta<typeof SectionHeader> = {
  title: 'Layout/SectionHeader',
  component: SectionHeader,
  argTypes: {
    titleVariant: { control: 'select', options: ['h1', 'h2', 'h3', 'h4', 'h5'] },
    divider: { control: 'boolean' },
    title: { control: 'text' },
    subtitle: { control: 'text' },
    actions: { control: false },
    avatar: { control: false },
  },
  args: {
    title: 'Калькулятор наград (LP Store)',
    subtitle: 'Актуальные курсы обмена и расчёт маржинальности в Jita 4-4',
    titleVariant: 'h3',
    divider: true,
  },
};

export default meta;
type Story = StoryObj<typeof SectionHeader>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => (
    <Card>
      <SectionHeader
        {...args}
        actions={
          <>
            <Button variant="secondary" size="sm" startIcon={<Icon icon="ArrowPathIcon" size="sm" />}>
              Обновить
            </Button>
            <Button size="sm" startIcon={<Icon icon="PlusIcon" size="sm" />}>
              Добавить
            </Button>
          </>
        }
      />
    </Card>
  ),
};

// 2. Витрина: Шапка страницы, шапка карточки с иконкой/аватаром и кастомный JSX-заголовок
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      {/* Блок 1: Шапка страницы с разделителем (divider: true) */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Шапка страницы (divider: true + actions)
        </Text>

        <SectionHeader
          title="Stalzone Market"
          subtitle="Мониторинг аукционных лотов и динамика цен"
          titleVariant="h2"
          divider
          actions={
            <>
              <IconButton variant="secondary" size="sm" icon="FunnelIcon" title="Фильтры" />
              <Button size="sm" startIcon={<Icon icon="PlusIcon" size="sm" />}>
                Новый лот
              </Button>
            </>
          }
        />
      </Card>

      {/* Блок 2: Компактная шапка карточки с иконкой (avatar) и бейджем в заголовке */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          С иконкой (avatar) и кастомным JSX-заголовком
        </Text>

        <SectionHeader
          avatar={
            <Flex align="center" justify="center" className="bg-theme-raised size-9 rounded-sm border">
              <Icon icon="CalculatorIcon" size="md" intent="accent" />
            </Flex>
          }
          title={
            <Flex align="center">
              <Text variant="h4">Сводка производства</Text>
              <Badge size="sm" intent="success">
                Активно
              </Badge>
            </Flex>
          }
          subtitle="Обновлено автоматически 3 минуты назад"
          actions={<IconButton size="sm" icon="EllipsisVerticalIcon" title="Меню" />}
        />
      </Card>
    </Flex>
  ),
};
