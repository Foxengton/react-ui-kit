import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Card } from '../card';
import { FieldBuilder } from '../field';
import { Flex } from '../flex';
import { Grid } from '../grid';
import { Text } from '../text';

import { RadioGroup, RadioOption } from './radio-group';

const ORDER_TYPES = [
  { id: 'buy', label: 'Ордер на покупку (Buy)' },
  { id: 'sell', label: 'Ордер на продажу (Sell)' },
  { id: 'contract', label: 'Частный контракт', disabled: true },
];

const meta: Meta<typeof RadioGroup> = {
  title: 'Forms/RadioGroup',
  component: RadioGroup,
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'dark'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] },
    disabled: { control: 'boolean' },
    invalid: { control: 'boolean' },
    options: { control: false },
    children: { control: false },
  },
  args: {
    variant: 'default',
    size: 'md',
    orientation: 'vertical',
    disabled: false,
    invalid: false,
  },
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: ({ variant, size, orientation, disabled, invalid }) => {
    const [selected, setSelected] = useState('buy');

    return (
      <RadioGroup
        variant={variant}
        size={size}
        orientation={orientation}
        disabled={disabled}
        invalid={invalid}
        options={ORDER_TYPES}
        value={selected}
        onChange={setSelected}
      >
        {item => (
          <RadioOption key={item.id} value={item.id} disabled={item.disabled}>
            {item.label}
          </RadioOption>
        )}
      </RadioGroup>
    );
  },
};

// 2. Витрина: Ориентация, размеры, варианты поверхностей и FieldBuilder
export const Showcase: Story = {
  render: () => {
    const [mode, setMode] = useState('instant');
    const [period, setPeriod] = useState('7d');

    return (
      <Flex direction="col" gap={4}>
        {/* Блок 1: Вертикальный и горизонтальный режимы */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Ориентация (vertical vs horizontal) и заблокированные пункты
          </Text>

          <Grid cols={2}>
            <RadioGroup options={ORDER_TYPES} value={mode} onChange={setMode}>
              {item => (
                <RadioOption key={item.id} value={item.id} disabled={item.disabled}>
                  {item.label}
                </RadioOption>
              )}
            </RadioGroup>

            <Flex direction="col" gap={3}>
              <Text variant="caption">Горизонтальный выбор периода:</Text>
              <RadioGroup orientation="horizontal" variant="dark" value={period} onChange={setPeriod}>
                <RadioOption value="24h">24 часа</RadioOption>
                <RadioOption value="7d">7 дней</RadioOption>
                <RadioOption value="30d">30 дней</RadioOption>
              </RadioGroup>
            </Flex>
          </Grid>
        </Card>

        {/* Блок 2: Размеры (sm → lg) и ошибка в FieldBuilder */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Размеры (sm → lg) и интеграция с FieldBuilder
          </Text>

          <Grid cols={2}>
            <Flex align="center" gap={6}>
              {(['sm', 'md', 'lg'] as const).map(s => (
                <Flex key={s} direction="col" align="center" gap={1}>
                  <RadioGroup size={s} defaultValue="a">
                    <RadioOption value="a">Size {s}</RadioOption>
                  </RadioGroup>
                </Flex>
              ))}
            </Flex>

            <FieldBuilder label="Способ расчёта налога" required errors={['Выберите один из доступных вариантов']}>
              <RadioGroup orientation="horizontal">
                <RadioOption value="npc">Станция NPC</RadioOption>
                <RadioOption value="citadel">Цитадель</RadioOption>
              </RadioGroup>
            </FieldBuilder>
          </Grid>
        </Card>
      </Flex>
    );
  },
};
