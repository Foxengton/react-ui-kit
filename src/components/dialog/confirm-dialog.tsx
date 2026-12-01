import { ReactNode } from 'react';

import { Button, ButtonVariants } from '../button';
import { Flex } from '../flex';
import { Icon, IconName } from '../icon';
import { Text } from '../text';

import { DialogProps } from './dialog';
import { DialogBuilder } from './dialog-builder';

export type ConfirmDialogProps = Omit<DialogProps, 'children' | 'size'> & {
  /** Заголовок окна подтверждения */
  header: ReactNode;
  /** Описание действия (строка автоматически оборачивается в <Text>) */
  children: ReactNode;
  /** Коллбэк при нажатии на кнопку подтверждения */
  onConfirm: () => void | Promise<unknown>;
  /** Текст кнопки подтверждения (по умолчанию "Подтвердить") */
  confirmText?: ReactNode;
  /** Текст кнопки отмены (по умолчанию "Отмена") */
  cancelText?: ReactNode;
  /** Визуальный акцент действия (по умолчанию "danger") */
  intent?: Extract<ButtonVariants['variant'], 'danger' | 'warning' | 'primary'>;
  /** Состояние загрузки при выполнении асинхронного onConfirm */
  loading?: boolean;
  /** Размер окна (по умолчанию "xs") */
  size?: DialogProps['size'];
  /** Автоматически закрывать окно после успешного onConfirm (по умолчанию true) */
  closeOnConfirm?: boolean;
};

const confirmIconMap: Record<NonNullable<ConfirmDialogProps['intent']>, IconName> = {
  danger: 'ExclamationTriangleIcon',
  warning: 'ExclamationCircleIcon',
  primary: 'QuestionMarkCircleIcon',
};

export const ConfirmDialog = ({
  isOpen,
  onClose,
  header,
  children,
  onConfirm,
  confirmText = 'Подтвердить',
  cancelText = 'Отмена',
  intent = 'danger',
  loading = false,
  size = 'xs',
  closeOnConfirm = true,
  closeOnBackdrop = true,
  ...props
}: ConfirmDialogProps) => {
  const handleConfirm = async () => {
    await onConfirm();
    if (closeOnConfirm) {
      onClose();
    }
  };

  const isPrimitiveBody = typeof children === 'string' || typeof children === 'number';

  return (
    <DialogBuilder
      size={size}
      isOpen={isOpen}
      onClose={loading ? () => {} : onClose}
      closeOnBackdrop={closeOnBackdrop && !loading}
      hideCloseButton={loading}
      header={
        <Flex align="center" gap={2}>
          <Icon icon={confirmIconMap[intent]} size="md" intent={intent === 'primary' ? 'accent' : intent} />
          <span>{header}</span>
        </Flex>
      }
      actions={
        <>
          <Button variant="secondary" size="sm" disabled={loading} onClick={onClose}>
            {cancelText}
          </Button>
          <Button variant={intent} size="sm" loading={loading} onClick={handleConfirm}>
            {confirmText}
          </Button>
        </>
      }
      {...props}
    >
      {isPrimitiveBody ? <Text>{children}</Text> : children}
    </DialogBuilder>
  );
};

ConfirmDialog.displayName = 'ConfirmDialog';
