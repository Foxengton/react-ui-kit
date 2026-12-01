import React from 'react';

import { badgeStyles, type BadgeVariants } from './badge.variants';

export type BadgeProps = {
  children: React.ReactNode;
  icon?: React.ReactNode;
  intent?: BadgeVariants['intent'];
  color?: BadgeVariants['color'];
  size?: BadgeVariants['size'];
  className?: string;
} & Omit<React.HTMLAttributes<HTMLSpanElement>, 'color'>;

export const Badge = ({ children, icon, intent = 'info', color, size, className, onClick, ...props }: BadgeProps) => {
  // Если передан произвольный color — отключаем intent; иначе используем intent или дефолтный 'info'
  const resolvedIntent = color ? undefined : (intent ?? 'info');

  return (
    <span
      onClick={onClick}
      className={badgeStyles({
        intent: resolvedIntent,
        color,
        size,
        isClickable: Boolean(onClick),
        className,
      })}
      {...props}
    >
      {icon}
      {children}
    </span>
  );
};

Badge.displayName = 'Badge';
