import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Button } from '../button';
import { Card } from '../card';
import { CheckboxField, InputField, SwitchField } from '../field';
import { Flex } from '../flex';
import { Text } from '../text';

import { Form } from './form';

const meta: Meta<typeof Form> = {
  title: 'Forms/Form',
  component: Form,
  argTypes: {
    disabled: { control: 'boolean' },
    children: { control: false },
  },
  args: {
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Form>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => (
    <Card className="max-w-md">
      <Form
        {...args}
        onSubmit={e => {
          e.preventDefault();
        }}
      >
        <Flex direction="col" gap={2}>
          <InputField label="Название профиля" required placeholder="Введите имя..." />
          <SwitchField label="Автоматическая синхронизация" defaultChecked />

          <Flex align="center" justify="end">
            <Button type="submit" size="sm">
              Сохранить
            </Button>
          </Flex>
        </Flex>
      </Form>
    </Card>
  ),
};

// 2. Витрина: Массовая блокировка всей формы (например, во время отправки на сервер)
export const Showcase: Story = {
  render: () => {
    const [isSubmitting, setIsSubmitting] = useState(false);

    return (
      <Flex direction="col" gap={4}>
        <Card className="max-w-lg">
          <Flex align="center" justify="between">
            <Text variant="caption" intent="muted" className="font-semibold uppercase">
              Блокировка всей формы через &lt;Form disabled&gt;
            </Text>

            <SwitchField label="Имитация отправки:" size="sm" checked={isSubmitting} onChange={setIsSubmitting} />
          </Flex>

          <Form
            disabled={isSubmitting}
            onSubmit={e => {
              e.preventDefault();
            }}
          >
            <Flex direction="col" gap={2}>
              <InputField label="Идентификатор персонажа" required defaultValue="Pilot_01" />
              <CheckboxField label="Учитывать налог станции" defaultChecked />

              <Flex align="center" justify="end">
                <Button type="button" variant="secondary" size="sm">
                  Сбросить
                </Button>
                <Button type="submit" size="sm" loading={isSubmitting} loadingText="Сохранение...">
                  Сохранить настройки
                </Button>
              </Flex>
            </Flex>
          </Form>
        </Card>
      </Flex>
    );
  },
};
