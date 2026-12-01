import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Card } from '../card';
import { SwitchField } from '../field';
import { Flex } from '../flex';
import { Text } from '../text';

import { Switch } from './switch';

const meta: Meta<typeof Switch> = {
  title: 'Forms/Switch',
  component: Switch,
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    invalid: { control: 'boolean' },
    checked: { control: 'boolean' },
  },
  args: {
    size: 'md',
    disabled: false,
    invalid: false,
  },
};

export default meta;
type Story = StoryObj<typeof Switch>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => {
    const [enabled, setEnabled] = useState(true);
    return <Switch {...args} checked={enabled} onChange={setEnabled} />;
  },
};

// 2. Витрина: Размеры, состояния и работа внутри FieldBuilder
export const Showcase: Story = {
  render: () => {
    const [autoSync, setAutoSync] = useState(true);
    const [compactMode, setCompactMode] = useState(false);

    return (
      <Flex direction="col" gap={4}>
        {/* Блок 1: Шкала размеров (sm / md / lg) и Disabled */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Размеры (sm → lg) и состояние Disabled
          </Text>

          <Flex align="center" gap={4} wrap>
            <Flex direction="col" align="center" gap={1}>
              <Switch size="sm" defaultChecked />
              <Text variant="caption" mono>
                sm
              </Text>
            </Flex>

            <Flex direction="col" align="center" gap={1}>
              <Switch size="md" defaultChecked />
              <Text variant="caption" mono>
                md
              </Text>
            </Flex>

            <Flex direction="col" align="center" gap={1}>
              <Switch size="lg" defaultChecked />
              <Text variant="caption" mono>
                lg
              </Text>
            </Flex>

            <Flex direction="col" align="center" gap={1} className="ml-4">
              <Switch disabled defaultChecked />
              <Text variant="caption" mono>
                disabled on
              </Text>
            </Flex>

            <Flex direction="col" align="center" gap={1}>
              <Switch disabled defaultChecked={false} />
              <Text variant="caption" mono>
                disabled off
              </Text>
            </Flex>
          </Flex>
        </Card>

        {/* Блок 2: Интеграция с FieldBuilder (клик по подписи переключает тумблер) */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            В составе FieldBuilder (inline и inline-reverse)
          </Text>

          <Flex direction="col" gap={2}>
            <SwitchField label="Автосинхронизация цен каждые 5 минут" checked={autoSync} onChange={setAutoSync} />
            <SwitchField layout="inline" label="Компактный режим таблицы:" size="sm" checked={compactMode} onChange={setCompactMode} />
            <SwitchField label="Подтвердить правила обмена" errors={['Необходимо активировать переключатель']} defaultChecked={false} />
          </Flex>
        </Card>
      </Flex>
    );
  },
};
