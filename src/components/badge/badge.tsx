import React from 'react';

import { badgeStyles, type BadgeVariants } from './badge.variants';

export type BadgeProps = {
  children: React.ReactNode;
  icon?: React.ReactNode;
  intent?: BadgeVariants['intent'];
  size?: BadgeVariants['size'];
  className?: string;
} & Omit<React.HTMLAttributes<HTMLSpanElement>, 'color'>;

export const Badge = ({ children, icon, intent = 'info', size, className, onClick, ...props }: BadgeProps) => {
  return (
    <span
      onClick={onClick}
      className={badgeStyles({
        intent,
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
