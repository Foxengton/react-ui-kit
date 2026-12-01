import type { Meta, StoryObj } from '@storybook/react-vite';

import { ButtonGroup, type ButtonVariants } from '../button';
import { Card } from '../card';
import { Flex } from '../flex';
import { Text } from '../text';

import { IconButton } from './icon-button';

const VARIANTS: NonNullable<ButtonVariants['variant']>[] = ['ghost', 'subtle', 'secondary', 'primary'];
const SIZES: NonNullable<ButtonVariants['size']>[] = ['sm', 'md', 'lg', 'xl'];

const meta: Meta<typeof IconButton> = {
  title: 'Actions/IconButton',
  component: IconButton,
  argTypes: {
    icon: {
      control: 'select',
      options: ['PlusIcon', 'PencilIcon', 'TrashIcon', 'ArrowPathIcon', 'Cog6ToothIcon', 'XMarkIcon'],
    },
    variant: { control: 'select', options: VARIANTS },
    size: { control: 'select', options: SIZES },
    iconPosition: { control: 'inline-radio', options: ['start', 'end'] },
    outline: { control: 'boolean' },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    children: { control: 'text' },
  },
  args: {
    icon: 'PlusIcon',
    variant: 'secondary',
    size: 'md',
    iconPosition: 'start',
    outline: false,
    disabled: false,
    loading: false,
    title: 'Добавить элемент',
  },
};

export default meta;
type Story = StoryObj<typeof IconButton>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
};

// 2. Витрина: Квадратные кнопки-иконки, размеры, позиции иконок и группы
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      {/* Блок 1: Варианты (Icon-only) и состояние загрузки */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Варианты / Disabled / Loading (Icon-Only)
        </Text>

        <Flex align="center" justify="center" wrap>
          {VARIANTS.map(v => (
            <IconButton key={v} variant={v} icon="Cog6ToothIcon" title={`Variant: ${v}`} />
          ))}
          <IconButton variant="secondary" icon="TrashIcon" disabled title="Disabled" />
          <IconButton variant="secondary" icon="ArrowPathIcon" loading title="Loading" />
        </Flex>
      </Card>

      {/* Блок 2: Шкала размеров (sm → xl) и стиль иконки (Solid vs Outline) */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Размеры (sm → xl) и стиль иконки (Solid / Outline)
        </Text>

        <Flex align="center" justify="center" wrap>
          {SIZES.map(s => (
            <Flex key={s} direction="col" align="center" gap={1}>
              <IconButton variant="secondary" size={s} icon="SunIcon" title={`Size ${s}`} />
              <Text variant="caption" mono>
                {s}
              </Text>
            </Flex>
          ))}

          <Flex direction="col" align="center" gap={1} className="ml-4">
            <IconButton variant="secondary" size="lg" icon="BellIcon" outline title="Outline 24px" />
            <Text variant="caption" mono>
              outline
            </Text>
          </Flex>
        </Flex>
      </Card>

      {/* Блок 3: С текстом (iconPosition: start / end) и в ButtonGroup */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          С текстом (iconPosition) и в составе ButtonGroup
        </Text>

        <Flex align="center" justify="center" wrap>
          <IconButton variant="primary" size="sm" icon="PlusIcon" iconPosition="start">
            Создать
          </IconButton>

          <IconButton variant="secondary" size="sm" icon="ArrowRightIcon" iconPosition="end">
            Перейти
          </IconButton>

          <ButtonGroup variant="secondary" size="sm" attached>
            <IconButton icon="PencilIcon" title="Редактировать" />
            <IconButton icon="DocumentDuplicateIcon" title="Дублировать" />
            <IconButton icon="TrashIcon" title="Удалить" />
          </ButtonGroup>
        </Flex>
      </Card>
    </Flex>
  ),
};
