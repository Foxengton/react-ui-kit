import React from 'react';

import { dividerStyles, type DividerVariants } from './divider.variants';

export type DividerProps = {
  children?: React.ReactNode;
  className?: string;
} & DividerVariants &
  Omit<React.ComponentPropsWithoutRef<'div'>, 'children'>;

export function Divider({ orientation = 'horizontal', spacing = 'none', tone = 'default', children, className, ...props }: DividerProps) {
  const styles = dividerStyles({ orientation, spacing, tone });

  // Если нет подписи посередине — рендерим максимально лёгкую одиночную линию
  if (!children) {
    return (
      <div role="separator" aria-orientation={orientation} className={styles.base({ className })} {...props}>
        <span className={styles.line()} />
      </div>
    );
  }

  // Если есть текст/бейдж — рендерим две линии по бокам от контента
  return (
    <div role="separator" aria-orientation={orientation} className={styles.base({ className })} {...props}>
      <span className={styles.line()} />
      <span className={styles.label()}>{children}</span>
      <span className={styles.line()} />
    </div>
  );
}

Divider.displayName = 'Divider';
