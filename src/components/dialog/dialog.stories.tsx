import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Button } from '../button';
import { Card } from '../card';
import { InputField, InputNumberField } from '../field';
import { Flex } from '../flex';
import { Text } from '../text';

import { ConfirmDialog } from './confirm-dialog';
import { Dialog, DialogActions, DialogContent, DialogHeader } from './dialog';
import { DialogBuilder } from './dialog-builder';
import type { DialogVariants } from './dialog.variants';

const SIZES: NonNullable<DialogVariants['size']>[] = ['xs', 'sm', 'md', 'lg', 'xl'];

const meta: Meta<typeof Dialog> = {
  title: 'Overlays/Dialog',
  component: Dialog,
  argTypes: {
    size: { control: 'select', options: SIZES },
    closeOnBackdrop: { control: 'boolean' },
    isOpen: { control: false },
    onClose: { control: false },
    children: { control: false },
  },
  args: {
    size: 'md',
    closeOnBackdrop: true,
  },
};

export default meta;
type Story = StoryObj<typeof Dialog>;

// 1. Интерактивная песочница (только в шапке Docs)
export const Playground: Story = {
  tags: ['!dev'],
  render: args => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Открыть Dialog ({args.size})</Button>

        <Dialog {...args} isOpen={open} onClose={() => setOpen(false)}>
          <DialogHeader>Параметры ордера</DialogHeader>
          <DialogContent>
            <Flex direction="col" gap={2}>
              <InputField label="Название предмета" required placeholder="Например: Tritanium" />
              <InputNumberField label="Количество" defaultValue="50000" className="font-mono" />
            </Flex>
          </DialogContent>
          <DialogActions>
            <Button variant="secondary" size="sm" onClick={() => setOpen(false)}>
              Отмена
            </Button>
            <Button variant="primary" size="sm" onClick={() => setOpen(false)}>
              Сохранить
            </Button>
          </DialogActions>
        </Dialog>
      </>
    );
  },
};

// 2. Витрина: Подтверждение удаления (DialogBuilder), формы и шкала размеров
export const Showcase: Story = {
  render: () => {
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [activeSize, setActiveSize] = useState<NonNullable<DialogVariants['size']> | null>(null);

    return (
      <Flex direction="col" gap={4}>
        {/* Блок 1: Быстрое подтверждение через DialogBuilder */}
        <Card>
          <Text variant="caption" intent="muted" className="font-semibold uppercase">
            Сценарии: Подтверждение действия (DialogBuilder) и размеры
          </Text>

          <Flex align="center" justify="center" wrap>
            <Button variant="primary" size="sm" onClick={() => setConfirmOpen(true)}>
              Удалить запись (xs + DialogBuilder)
            </Button>

            {SIZES.map(s => (
              <Button key={s} variant="secondary" size="sm" onClick={() => setActiveSize(s)}>
                Размер: {s}
              </Button>
            ))}
          </Flex>
        </Card>

        {/* Модалка подтверждения через DialogBuilder */}
        <DialogBuilder
          size="xs"
          isOpen={confirmOpen}
          onClose={() => setConfirmOpen(false)}
          header="Удалить выбранный ордер?"
          actions={
            <>
              <Button variant="secondary" size="sm" onClick={() => setConfirmOpen(false)}>
                Отмена
              </Button>
              <Button variant="primary" size="sm" onClick={() => setConfirmOpen(false)}>
                Удалить
              </Button>
            </>
          }
        >
          <Text>Это действие нельзя отменить. Запись будет навсегда удалена из истории отслеживания.</Text>
        </DialogBuilder>

        {/* Демонстрация выбранного размера */}
        {activeSize && (
          <Dialog size={activeSize} isOpen={Boolean(activeSize)} onClose={() => setActiveSize(null)}>
            <DialogHeader>Модальное окно (size: &quot;{activeSize}&quot;)</DialogHeader>
            <DialogContent>
              <Text>
                Контент автоматически адаптируется под максимальную ширину выбранного размера и прокручивается, если превышает 80% высоты экрана.
              </Text>
            </DialogContent>
            <DialogActions>
              <Button variant="secondary" size="sm" onClick={() => setActiveSize(null)}>
                Закрыть
              </Button>
            </DialogActions>
          </Dialog>
        )}
      </Flex>
    );
  },
};

export const ConfirmDanger: StoryObj<typeof ConfirmDialog> = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button variant="danger" onClick={() => setOpen(true)}>
          Удалить ордер
        </Button>

        <ConfirmDialog
          isOpen={open}
          onClose={() => setOpen(false)}
          header="Удалить выбранный ордер?"
          confirmText="Удалить"
          intent="danger"
          onConfirm={() => {
            console.log('Ордер удалён');
          }}
        >
          Это действие нельзя отменить. Запись будет навсегда удалена из истории отслеживания.
        </ConfirmDialog>
      </>
    );
  },
};

export const ConfirmIntentsAndAsync: StoryObj<typeof ConfirmDialog> = {
  render: () => {
    const [activeIntent, setActiveIntent] = useState<'danger' | 'warning' | 'primary' | null>(null);
    const [loading, setLoading] = useState(false);

    const handleAsyncConfirm = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setLoading(false);
    };

    return (
      <Flex align="center" gap={2} wrap>
        <Button variant="danger" onClick={() => setActiveIntent('danger')}>
          Danger (Удаление)
        </Button>
        <Button variant="warning" onClick={() => setActiveIntent('warning')}>
          Warning (Сброс)
        </Button>
        <Button variant="primary" onClick={() => setActiveIntent('primary')}>
          Primary (Подтверждение)
        </Button>

        <ConfirmDialog
          isOpen={activeIntent === 'danger'}
          onClose={() => setActiveIntent(null)}
          header="Удалить аккаунт?"
          confirmText="Удалить навсегда"
          intent="danger"
          loading={loading}
          onConfirm={handleAsyncConfirm}
        >
          Все данные профиля, настройки и история операций будут безвозвратно стерты.
        </ConfirmDialog>

        <ConfirmDialog
          isOpen={activeIntent === 'warning'}
          onClose={() => setActiveIntent(null)}
          header="Сбросить несохранённые изменения?"
          confirmText="Сбросить"
          intent="warning"
          loading={loading}
          onConfirm={handleAsyncConfirm}
        >
          Все внесённые правки в текущей форме будут потеряны и вернутся к исходным значениям.
        </ConfirmDialog>

        <ConfirmDialog
          isOpen={activeIntent === 'primary'}
          onClose={() => setActiveIntent(null)}
          header="Опубликовать изменения?"
          confirmText="Опубликовать"
          intent="primary"
          loading={loading}
          onConfirm={handleAsyncConfirm}
        >
          Обновлённая конфигурация сразу станет доступна всем пользователям системы.
        </ConfirmDialog>
      </Flex>
    );
  },
};
