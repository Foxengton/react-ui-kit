import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fireEvent, userEvent, within } from 'storybook/test';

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

// 3. Защита неактивных кнопок-ссылок: нативный `<a>` не поддерживает `disabled`, поэтому клик по
// `disabled`-ссылке (`as="a"` / `as="link"`) не должен вызывать пользовательский `onClick` и переход
// по `href`, тогда как активная ссылка продолжает работать как обычно.
export const DisabledLinkGuard: Story = {
  render: () => {
    const [disabledClicks, setDisabledClicks] = useState(0);
    const [enabledClicks, setEnabledClicks] = useState(0);

    return (
      <Flex direction="col" gap={2} align="center">
        <Button as="a" href="#target" disabled onClick={() => setDisabledClicks(prev => prev + 1)}>
          Недоступный якорь
        </Button>
        <Button as="link" href="#target" disabled onClick={() => setDisabledClicks(prev => prev + 1)}>
          Недоступный Link
        </Button>
        <Button
          as="a"
          href="#target"
          onClick={event => {
            event.preventDefault();
            setEnabledClicks(prev => prev + 1);
          }}
        >
          Активный якорь
        </Button>
        <Text data-testid="disabled-clicks">{disabledClicks}</Text>
        <Text data-testid="enabled-clicks">{enabledClicks}</Text>
      </Flex>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Неактивные ссылки помечены aria-disabled, а клик по ним перехватывается (preventDefault +
    // stopPropagation) даже несмотря на pointer-events-none — вызывать onClick нельзя.
    const disabledLinks = await canvas.findAllByRole('link', { name: /Недоступный/ });
    for (const link of disabledLinks) {
      await expect(link).toHaveAttribute('aria-disabled', 'true');
      fireEvent.click(link);
    }

    // Активная ссылка по-прежнему вызывает пользовательский onClick.
    const enabledLinks = await canvas.findAllByRole('link', { name: 'Активный якорь' });
    for (const link of enabledLinks) {
      await userEvent.click(link);
    }

    for (const counter of canvas.getAllByTestId('disabled-clicks')) {
      await expect(counter).toHaveTextContent('0');
    }
    for (const counter of canvas.getAllByTestId('enabled-clicks')) {
      await expect(counter).toHaveTextContent('1');
    }
  },
};
