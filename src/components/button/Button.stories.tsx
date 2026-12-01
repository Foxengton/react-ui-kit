import type { Meta, StoryObj } from '@storybook/react-vite';

import { Card } from '../card';
import { Flex } from '../flex';
import { AddIcon, EditIcon, Icon, RemoveIcon } from '../icon';
import { Text } from '../text';

import { Button } from './button';
import { ButtonGroup } from './button-group';
import type { ButtonVariants } from './button.variants';

const BASE_VARIANTS: NonNullable<ButtonVariants['variant']>[] = ['primary', 'secondary', 'subtle', 'ghost', 'link'];
const INTENT_VARIANTS: NonNullable<ButtonVariants['variant']>[] = ['danger', 'warning', 'success', 'info'];
const ALL_VARIANTS: NonNullable<ButtonVariants['variant']>[] = [...BASE_VARIANTS, ...INTENT_VARIANTS];
const SIZES: NonNullable<ButtonVariants['size']>[] = ['sm', 'md', 'lg', 'xl'];

const meta: Meta<typeof Button> = {
  title: 'Actions/Button',
  component: Button,
  argTypes: {
    variant: { control: 'select', options: ALL_VARIANTS },
    size: { control: 'select', options: SIZES },
    as: { control: 'select', options: ['button', 'a', 'link'] },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    loadingText: { control: 'text' },
    startIcon: {
      options: ['none', 'add', 'edit', 'remove'],
      mapping: {
        none: undefined,
        add: <AddIcon />,
        edit: <EditIcon />,
        remove: <RemoveIcon />,
      },
      control: { type: 'inline-radio' },
    },
    endIcon: {
      options: ['none', 'arrow'],
      mapping: {
        none: undefined,
        arrow: <Icon icon="ArrowRightIcon" />,
      },
      control: { type: 'inline-radio' },
    },
  },
  args: {
    children: 'Кнопка действия',
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
};

// 2. Витрина всех вариантов, состояний загрузки и ссылок
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      {/* Блок 1: Базовые варианты, статусы, Disabled и Loading */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Базовые варианты / Статусы / Disabled / Loading
        </Text>

        <Flex align="center" justify="center" wrap>
          {BASE_VARIANTS.map(v => (
            <Button key={v} variant={v}>
              {v}
            </Button>
          ))}
        </Flex>

        <Flex align="center" justify="center" wrap>
          {INTENT_VARIANTS.map(v => (
            <Button key={v} variant={v}>
              {v}
            </Button>
          ))}
        </Flex>

        <Flex align="center" justify="center" wrap>
          {BASE_VARIANTS.map(v => (
            <Button key={v} variant={v} disabled>
              {v}
            </Button>
          ))}
        </Flex>

        <Flex align="center" justify="center" wrap>
          <Button variant="primary" loading>
            Сохранить
          </Button>
          <Button variant="secondary" loading loadingText="Синхронизация...">
            Синхронизировать
          </Button>
        </Flex>
      </Card>

      {/* Блок 2: Размеры и иконки */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Размеры (sm → xl) и иконки
        </Text>

        <Flex align="center" justify="center" wrap>
          {SIZES.map(s => (
            <Button key={s} size={s} startIcon={<AddIcon />}>
              Size {s}
            </Button>
          ))}
        </Flex>

        <Flex align="center" justify="center" wrap>
          <Button variant="secondary" startIcon={<EditIcon />}>
            Изменить
          </Button>
          <Button variant="secondary" endIcon={<Icon icon="ArrowRightIcon" />}>
            Далее
          </Button>
          <Button variant="danger" startIcon={<RemoveIcon />}>
            Удалить
          </Button>
        </Flex>
      </Card>

      {/* Блок 3: Ссылки (variant="link" и as="a") и ButtonGroup */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Текстовые ссылки (variant=&quot;link&quot;) и группы кнопок
        </Text>

        <Flex align="center" justify="center" gap={4} wrap>
          <Text variant="paragraph">
            Не нашли нужный предмет?{' '}
            <Button variant="link" size="md">
              Сбросить фильтры
            </Button>
          </Text>

          <Button as="a" href="#market" variant="link" size="sm" endIcon={<Icon icon="ArrowTopRightOnSquareIcon" size="sm" />}>
            Открыть в маркете
          </Button>

          <ButtonGroup variant="secondary" size="sm" attached>
            <Button>День</Button>
            <Button>Неделя</Button>
            <Button>Месяц</Button>
          </ButtonGroup>
        </Flex>
      </Card>
    </Flex>
  ),
};
