import { ComponentPropsWithoutRef, ReactNode } from 'react';

import { progressStyles, type ProgressVariants } from './progress.variants';

export type ProgressProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'> &
  ProgressVariants & {
    /** Текущее значение прогресса */
    value: number;
    /** Максимальное значение (по умолчанию 100) */
    max?: number;
    /** Опциональная подпись слева над шкалой */
    label?: ReactNode;
    /** Показывать процент справа над шкалой */
    showValue?: boolean;
    /** Кастомное форматирование значения (например, "45 / 50 мест") */
    formatValue?: (value: number, max: number, percent: number) => ReactNode;
    /** Дополнительный класс для полоски заполнения */
    indicatorClassName?: string;
  };

export function Progress({
  value,
  max = 100,
  label,
  showValue = false,
  formatValue,
  variant,
  size,
  intent,
  className,
  indicatorClassName,
  ...props
}: ProgressProps) {
  const safeMax = max > 0 ? max : 100;
  const clampedValue = Math.min(Math.max(value, 0), safeMax);
  const percent = Math.round((clampedValue / safeMax) * 100);

  const styles = progressStyles({ variant, size, intent });
  const hasHeader = Boolean(label) || showValue;

  const renderedValue = formatValue ? formatValue(clampedValue, safeMax, percent) : `${percent}%`;

  return (
    <div className={styles.root({ className })} {...props}>
      {hasHeader && (
        <div className={styles.header()}>
          {label ? <span className={styles.label()}>{label}</span> : <span />}
          {showValue && <span className={styles.value()}>{renderedValue}</span>}
        </div>
      )}

      <div
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-label={typeof label === 'string' ? label : undefined}
        className={styles.track()}
      >
        <div className={styles.indicator({ className: indicatorClassName })} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

Progress.displayName = 'Progress';
