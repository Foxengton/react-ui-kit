import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Button } from '../button';
import { Card } from '../card';
import { Flex } from '../flex';
import { Text } from '../text';

import { Alert } from './alert';
import { type AlertVariants } from './alert.variants';

const INTENTS: NonNullable<AlertVariants['intent']>[] = ['info', 'success', 'warning', 'danger'];
const VARIANTS: NonNullable<AlertVariants['variant']>[] = ['solid', 'outline'];

const INTENT_LABELS: Record<NonNullable<AlertVariants['intent']>, string> = {
  info: 'Информационное сообщение: синхронизация маршрутов завершена.',
  success: 'Успешно: изменения в журнале локаций сохранены.',
  warning: 'Внимание: обнаружены несохранённые данные в текущей сессии.',
  danger: 'Ошибка: не удалось загрузить данные с сервера.',
};

const meta: Meta<typeof Alert> = {
  title: 'Feedback/Alert',
  component: Alert,
  argTypes: {
    intent: { control: 'inline-radio', options: INTENTS },
    variant: { control: 'inline-radio', options: VARIANTS },
    title: { control: 'text' },
    children: { control: 'text' },
    onClose: { control: false },
  },
  args: {
    intent: 'info',
    variant: 'solid',
    title: '',
    children: 'Системное уведомление с краткой информацией для пользователя.',
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
};

// 2. Витрина: Solid vs Outline + Заголовки и закрываемые уведомления
export const Showcase: Story = {
  render: () => {
    const [dismissed, setDismissed] = useState(false);

    return (
      <Flex direction="col" gap={4}>
        {VARIANTS.map(variant => (
          <Card key={variant}>
            <Text variant="caption" intent="muted" className="font-semibold uppercase">
              Variant: {variant}
            </Text>

            <Flex direction="col">
              {INTENTS.map(intent => (
                <Alert key={intent} intent={intent} variant={variant}>
                  {INTENT_LABELS[intent]}
                </Alert>
              ))}
            </Flex>
          </Card>
        ))}

        {/* Блок 3: Многострочное уведомление с заголовком и кнопкой закрытия */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            С заголовком (title) и кнопкой закрытия (onClose)
          </Text>

          {!dismissed ? (
            <Alert intent="warning" title="Требуется обновление токена доступа" onClose={() => setDismissed(true)}>
              Срок действия ключа авторизации истекает через 15 минут. Обновите сессию, чтобы фоновая синхронизация ордеров не прервалась.
            </Alert>
          ) : (
            <Button variant="secondary" size="sm" onClick={() => setDismissed(false)}>
              Показать уведомление снова
            </Button>
          )}
        </Card>
      </Flex>
    );
  },
};
