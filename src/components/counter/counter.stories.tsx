import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Card } from '../card';
import { CounterField } from '../field';
import { Flex } from '../flex';
import { Grid } from '../grid';
import { Text } from '../text';

import { Counter } from './counter';

const meta: Meta<typeof Counter> = {
  title: 'Forms/Counter',
  component: Counter,
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    variant: { control: 'inline-radio', options: ['default', 'dark'] },
    step: { control: { type: 'number', min: 1, max: 100 } },
    min: { control: 'number' },
    max: { control: 'number' },
    fullWidth: { control: 'boolean' },
    disabled: { control: 'boolean' },
    manualDisabled: { control: 'boolean' },
    value: { control: false },
    onChange: { control: false },
  },
  args: {
    size: 'md',
    variant: 'default',
    step: 1,
    min: 0,
    max: 20,
    fullWidth: false,
    disabled: false,
    manualDisabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Counter>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => {
    const [val, setVal] = useState(5);
    return <Counter {...args} value={val} onChange={setVal} />;
  },
};

// 2. Витрина: Лимиты (min/max), шаг (step), размеры и режимы блокировки
export const Showcase: Story = {
  render: () => {
    const [health, setHealth] = useState(8);
    const [batch, setBatch] = useState(100);
    const [lockedInput, setLockedInput] = useState(3);

    return (
      <Flex direction="col" gap={4}>
        {/* Блок 1: Ограничения min/max и шаг step */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Ограничения (min / max), шаг (step) и варианты поверхностей
          </Text>

          <Grid cols={2}>
            <CounterField label="Здоровье персонажа (min: 0, max: 10)" value={health} min={0} max={10} onChange={setHealth} />
            <CounterField label="Партия предметов (step: 50, variant: dark)" variant="dark" value={batch} min={0} step={50} onChange={setBatch} />
          </Grid>
        </Card>

        {/* Блок 2: Размеры (sm → lg) и блокировки */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Размеры (sm → lg), запрет ручного ввода (manualDisabled) и fullWidth
          </Text>

          <Flex align="center" justify="center" gap={4} wrap>
            <Flex direction="col" align="center" justify="center" gap={1}>
              <Counter size="sm" value={1} onChange={() => {}} />
              <Text variant="caption" mono>
                sm
              </Text>
            </Flex>

            <Flex direction="col" align="center" justify="center" gap={1}>
              <Counter size="md" value={2} onChange={() => {}} />
              <Text variant="caption" mono>
                md
              </Text>
            </Flex>

            <Flex direction="col" align="center" justify="center" gap={1}>
              <Counter size="lg" value={3} onChange={() => {}} />
              <Text variant="caption" mono>
                lg
              </Text>
            </Flex>

            <CounterField label="Только кнопками (manualDisabled)" value={lockedInput} min={1} max={5} manualDisabled onChange={setLockedInput} />
          </Flex>
        </Card>
      </Flex>
    );
  },
};
