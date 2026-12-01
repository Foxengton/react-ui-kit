import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Card } from '../card';
import { CheckboxField } from '../field';
import { Flex } from '../flex';
import { Text } from '../text';

import { Checkbox } from './checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Forms/Checkbox',
  component: Checkbox,
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'dark'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    invalid: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    checked: { control: 'boolean' },
  },
  args: {
    variant: 'default',
    size: 'md',
    disabled: false,
    invalid: false,
    indeterminate: false,
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => {
    const [checked, setChecked] = useState(true);
    return <Checkbox {...args} checked={checked} onChange={setChecked} />;
  },
};

// 2. Витрина: Размеры, состояния и работа в составе FieldBuilder
export const Showcase: Story = {
  render: () => {
    const [selectedItems, setSelectedItems] = useState([true, false]);
    const allChecked = selectedItems.every(Boolean);
    const isIndeterminate = selectedItems.some(Boolean) && !allChecked;

    return (
      <Flex direction="col" gap={4}>
        {/* Блок 1: Размеры (sm → lg), варианты и состояния */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Размеры (sm → lg), варианты поверхностей и состояния
          </Text>

          <Flex align="center" justify="center" gap={4} wrap>
            {(['sm', 'md', 'lg'] as const).map(s => (
              <Flex key={s} direction="col" align="center" gap={1}>
                <Checkbox size={s} defaultChecked />
                <Text variant="caption" mono>
                  {s}
                </Text>
              </Flex>
            ))}

            <Flex direction="col" align="center" gap={1} className="ml-4">
              <Checkbox variant="dark" defaultChecked={false} />
              <Text variant="caption" mono>
                dark
              </Text>
            </Flex>

            <Flex direction="col" align="center" gap={1}>
              <Checkbox indeterminate />
              <Text variant="caption" mono>
                indeterminate
              </Text>
            </Flex>

            <Flex direction="col" align="center" gap={1}>
              <Checkbox disabled defaultChecked />
              <Text variant="caption" mono>
                disabled
              </Text>
            </Flex>
          </Flex>
        </Card>

        {/* Блок 2: Интерактивный список с родительским Indeterminate и FieldBuilder */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            В составе FieldBuilder и частичный выбор (Indeterminate)
          </Text>

          <Flex direction="col">
            <CheckboxField
              label="Выбрать все позиции"
              checked={allChecked}
              indeterminate={isIndeterminate}
              onChange={checked => setSelectedItems([checked, checked])}
            />

            <Flex direction="col" gap={1} className="border-theme-base ml-2 border-l pl-3">
              <CheckboxField label="Позиция #1 (Tritanium)" checked={selectedItems[0]} onChange={val => setSelectedItems([val, selectedItems[1]])} />

              <CheckboxField label="Позиция #2 (Pyerite)" checked={selectedItems[1]} onChange={val => setSelectedItems([selectedItems[0], val])} />
            </Flex>

            <CheckboxField label="Согласие на обработку данных" required errors={['Необходимо отметить этот пункт']} defaultChecked={false} />
          </Flex>
        </Card>
      </Flex>
    );
  },
};
