'use client';

import React from 'react';

import { Icon, type IconName } from '../icon';
import { IconButton } from '../icon-button';

import { alertStyles, type AlertVariants } from './alert.variants';

export type AlertProps = {
  intent?: AlertVariants['intent'];
  variant?: AlertVariants['variant'];
  title?: React.ReactNode;
  onClose?: () => void;
  children: React.ReactNode;
  className?: string;
};

const iconMap: Record<NonNullable<AlertVariants['intent']>, IconName> = {
  info: 'InformationCircleIcon',
  success: 'CheckCircleIcon',
  warning: 'ExclamationTriangleIcon',
  danger: 'XCircleIcon',
};

export const Alert = ({ children, title, intent = 'info', variant, onClose, className }: AlertProps) => {
  const styles = alertStyles({ intent, variant });
  const isAssertive = intent === 'danger' || intent === 'warning';

  return (
    <div role={isAssertive ? 'alert' : 'status'} className={styles.base({ className })}>
      <Icon icon={iconMap[intent]} size="md" className={styles.icon()} />

      <div className={styles.body()}>
        {title && <div className={styles.title()}>{title}</div>}
        <div className={styles.content()}>{children}</div>
      </div>

      {onClose && (
        <IconButton
          icon="XMarkIcon"
          size="sm"
          variant="warning"
          onClick={onClose}
          aria-label="Закрыть уведомление"
          className={styles.closeButton()}
        />
      )}
    </div>
  );
};

Alert.displayName = 'Alert';
