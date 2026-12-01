import type { Meta, StoryObj } from '@storybook/react-vite';

import { Card } from '../card';
import { Flex } from '../flex';
import { Grid } from '../grid';
import { Text } from '../text';

import { InputField, InputNumberField } from './field-controls';
import { FieldBuilder } from './field-presets';

const meta: Meta<typeof FieldBuilder> = {
  title: 'Forms/Field',
  component: FieldBuilder,
  argTypes: {
    layout: { control: 'inline-radio', options: ['default', 'inline', 'checkbox'] },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    invalid: { control: 'boolean' },
    label: { control: 'text' },
    description: { control: 'text' },
    children: { control: false },
  },
  args: {
    label: 'Название ордера',
    description: 'Укажите точное наименование предмета из базы',
    variant: 'default',
    required: true,
    disabled: false,
    invalid: false,
  },
};

export default meta;
type Story = StoryObj<typeof FieldBuilder>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => <InputField placeholder="Например: Tritanium" {...args} />,
};

// 2. Витрина: Состояния, ошибки, блокировка и варианты раскладки
export const Showcase: Story = {
  render: () => (
    <Flex direction="col" gap={4}>
      {/* Блок 1: Обычное поле, обязательное поле, ошибка с авто-подсветкой Input и Disabled */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Состояния поля (Обычное / Required / Errors / Disabled)
        </Text>

        <Grid cols={2}>
          <InputField label="Системный идентификатор" description="Используется для быстрого поиска" placeholder="J105432" />

          <InputNumberField label="Количество единиц" required defaultValue="1000" textAlign="end" className="font-mono" />

          <InputNumberField
            label="Цена за единицу"
            required
            errors={['Цена не может быть меньше 0.01 ISK', 'Проверьте баланс кошелька']}
            defaultValue="-50"
            textAlign="end"
            className="font-mono"
          />

          <InputField label="Заблокированное поле" description="Редактирование недоступно" disabled defaultValue="Только для чтения" />
        </Grid>
      </Card>

      {/* Блок 2: Раскладка (default vs inline) */}
      <Card>
        <Text variant="caption" intent="muted" className="font-semibold uppercase">
          Варианты раскладки (variant: default / inline)
        </Text>

        <Flex direction="col" gap={2}>
          <InputField layout="inline" label="Фильтр по тегу:" size="sm" placeholder="Введите тег..." />
        </Flex>
      </Card>
    </Flex>
  ),
};
