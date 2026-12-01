import type { Meta, StoryObj } from '@storybook/react-vite';

import { Card } from '../card';
import { FieldBuilder } from '../field';
import { Flex } from '../flex';
import { Grid } from '../grid';
import { Text } from '../text';

import { Textarea } from './textarea';

const meta: Meta<typeof Textarea> = {
  title: 'Forms/Textarea',
  component: Textarea,
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'dark'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    resize: { control: 'select', options: ['none', 'vertical', 'horizontal', 'both'] },
    validation: { control: 'select', options: [undefined, 'valid', 'invalid', 'validation'] },
    rows: { control: { type: 'number', min: 1, max: 12 } },
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
  args: {
    variant: 'default',
    size: 'md',
    resize: 'vertical',
    rows: 3,
    placeholder: 'Введите текст стиха или заметку...',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
};

// 2. Витрина: Варианты, размеры и интеграция с FieldBuilder
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      {/* Блок 1: Варианты поверхностей (default vs dark) и Disabled */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Варианты поверхностей (default / dark) и Disabled
        </Text>

        <Grid cols={2}>
          <Textarea variant="default" placeholder="Стандартное поле (variant: default)" />
          <Textarea variant="dark" placeholder="Углублённое поле (variant: dark)" />
          <Textarea disabled defaultValue="Заблокированное текстовое поле (disabled)" />
          <Textarea resize="none" rows={2} placeholder="Без возможности растягивания (resize: none)" />
        </Grid>
      </Card>

      {/* Блок 2: Размеры (sm → lg) */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Шкала размеров (sm → lg)
        </Text>

        <Flex direction="col">
          <Textarea size="sm" rows={2} placeholder="Size: sm (компактный)" />
          <Textarea size="md" rows={2} placeholder="Size: md (стандартный)" />
          <Textarea size="lg" rows={2} placeholder="Size: lg (крупный)" />
        </Flex>
      </Card>

      {/* Блок 3: Интеграция с FieldBuilder и валидация */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          В составе FieldBuilder (ошибки и подсказки)
        </Text>

        <Grid cols={2}>
          <FieldBuilder label="Художественное описание" description="Поддерживается перенос строк" required>
            <Textarea placeholder="Опишите событие локации..." />
          </FieldBuilder>

          <FieldBuilder label="Комментарий к ордеру" errors={['Текст превышает допустимый лимит в 500 символов']}>
            <Textarea defaultValue="Слишком длинный текст для проверки авто-подсветки ошибки..." />
          </FieldBuilder>
        </Grid>
      </Card>
    </Flex>
  ),
};
