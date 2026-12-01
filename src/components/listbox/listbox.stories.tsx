import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Badge } from '../badge';
import { Card } from '../card';
import { ListboxField } from '../field';
import { Flex } from '../flex';
import { Grid } from '../grid';
import { Text } from '../text';

import { Listbox } from './listbox';

interface RegionOption {
  id: number;
  name: string;
  security: string;
}

const REGIONS: RegionOption[] = [
  { id: 10000002, name: 'The Forge (Jita)', security: '0.9' },
  { id: 10000043, name: 'Domain (Amarr)', security: '1.0' },
  { id: 10000032, name: 'Sinq Laison (Dodixie)', security: '0.9' },
  { id: 10000030, name: 'Heimatar (Rens)', security: '0.9' },
];

const TAGS = ['Агрессия', 'Храбрость', 'Практичность', 'Чуткость', 'Осторожность', 'Духовность'];

const meta: Meta<typeof Listbox<RegionOption>> = {
  title: 'Forms/Listbox',
  component: Listbox,
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'dark'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    invalid: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
  args: {
    variant: 'default',
    size: 'md',
    disabled: false,
    invalid: false,
    placeholder: 'Выберите регион...',
  },
};

export default meta;
type Story = StoryObj<typeof Listbox<RegionOption>>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: ({ defaultValue: _defaultValue, ...args }) => {
    const [selected, setSelected] = useState<RegionOption | undefined>(REGIONS[0]);

    return (
      <div className="w-72">
        <Listbox<RegionOption>
          {...args}
          multiple={false}
          options={REGIONS}
          value={selected}
          onChange={setSelected}
          displayValue={item => item.name}
        />
      </div>
    );
  },
};

// 2. Витрина: Одиночный и множественный выбор, размеры и FieldBuilder
export const Showcase: Story = {
  render: () => {
    const [region, setRegion] = useState<RegionOption | undefined>(undefined);
    const [darkRegion, setDarkRegion] = useState<RegionOption | undefined>(REGIONS[1]);
    const [selectedTags, setSelectedTags] = useState<string[]>(['Агрессия', 'Храбрость']);

    return (
      <Flex direction="col" gap={4}>
        {/* Блок 1: Одиночный выбор (default vs dark) и плейсхолдер */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Одиночный выбор (default / dark) и placeholder
          </Text>

          <Grid cols={2}>
            <Listbox
              variant="default"
              options={REGIONS}
              value={region}
              onChange={setRegion}
              placeholder="Выберите торговый хаб..."
              displayValue={item => `${item.name} (${item.security})`}
            />

            <Listbox variant="dark" options={REGIONS} value={darkRegion} onChange={setDarkRegion} displayValue={item => item.name} />
          </Grid>
        </Card>

        {/* Блок 2: Множественный выбор (multiple) с рендером Badge */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Множественный выбор (multiple) с бейджами
          </Text>

          <Listbox
            multiple
            options={TAGS}
            value={selectedTags}
            onChange={setSelectedTags}
            placeholder="Выберите характеристики..."
            displayValue={tag => (
              <Badge size="sm" intent="accent">
                {tag}
              </Badge>
            )}
          />
        </Card>

        {/* Блок 3: Размеры (sm / md / lg) и ошибка в FieldBuilder */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Размеры (sm → lg), Disabled и ошибка в FieldBuilder
          </Text>

          <Grid cols={2}>
            <Flex direction="col">
              <Listbox size="sm" options={TAGS} defaultValue="Агрессия" />
              <Listbox size="md" options={TAGS} defaultValue="Храбрость" />
              <Listbox size="lg" options={TAGS} defaultValue="Духовность" />
            </Flex>

            <Flex direction="col">
              <ListboxField
                options={REGIONS}
                placeholder="Ничего не выбрано..."
                displayValue={r => r.name}
                label="Обязательный параметр"
                required
                errors={['Необходимо выбрать значение из списка']}
              />

              <Listbox disabled options={TAGS} defaultValue="Осторожность" />
            </Flex>
          </Grid>
        </Card>
      </Flex>
    );
  },
};
