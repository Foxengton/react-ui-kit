import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Card } from '../card';
import { Flex } from '../flex';
import { Grid } from '../grid';
import { Icon } from '../icon';
import { IconButton } from '../icon-button';
import { Text } from '../text';

import { Input } from './input';

const meta: Meta<typeof Input> = {
  title: 'Forms/Input',
  component: Input,
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'dark'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    validation: { control: 'select', options: [undefined, 'valid', 'invalid', 'validation'] },
    textAlign: { control: 'inline-radio', options: ['start', 'center', 'end'] },
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
    leftIcon: { control: false },
    rightIcon: { control: false },
  },
  args: {
    variant: 'default',
    size: 'md',
    placeholder: 'Введите название или ID...',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
};

// 2. Витрина: Варианты, размеры, иконки и состояния валидации
export const Showcase: Story = {
  render: () => {
    const [search, setSearch] = useState('');

    return (
      <Flex direction="col" gap={4}>
        {/* Блок 1: Варианты (default vs dark) и иконки */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Варианты поверхностей и иконки (с очисткой)
          </Text>

          <Grid cols={2}>
            <Input
              variant="default"
              value={search}
              onChangeValue={val => setSearch(val ?? '')}
              placeholder="Поиск (variant: default)..."
              leftIcon={<Icon icon="MagnifyingGlassIcon" size="sm" />}
              rightIcon={search ? <IconButton icon="XMarkIcon" size="sm" onClick={() => setSearch('')} title="Очистить" /> : undefined}
            />

            <Input variant="dark" placeholder="Поле на углублённом фоне (variant: dark)" leftIcon={<Icon icon="HashtagIcon" size="sm" />} />
          </Grid>
        </Card>

        {/* Блок 2: Размеры (sm / md / lg) и Disabled */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Размеры (sm → lg) и состояние Disabled
          </Text>

          <Flex direction="col">
            <Input size="sm" placeholder="Size: sm (компактный для таблиц)" />
            <Input size="md" placeholder="Size: md (стандартный)" />
            <Input size="lg" placeholder="Size: lg (крупный)" />
            <Input disabled defaultValue="Заблокированное поле (disabled)" />
          </Flex>
        </Card>

        {/* Блок 3: Состояния валидации и выравнивание чисел */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Валидация (valid / invalid / validation) и выравнивание
          </Text>

          <Grid cols={2}>
            <Input validation="valid" defaultValue="Корректное значение" />
            <Input validation="invalid" defaultValue="Ошибка ввода" />
            <Input validation="validation" defaultValue="Проверка значения..." />
            <Input
              textAlign="end"
              type="number"
              defaultValue="125000"
              className="font-mono"
              rightIcon={
                <Text variant="caption" mono>
                  ISK
                </Text>
              }
            />
          </Grid>
        </Card>
      </Flex>
    );
  },
};
