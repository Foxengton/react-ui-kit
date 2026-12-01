'use client';

import { ChangeEvent } from 'react';

import { useFieldContext } from '../field/field.context';
import { IconButton } from '../icon-button';
import { Input, type InputVariants } from '../input';

import { counterStyles, type CounterVariants } from './counter.variants';

export type CounterProps = CounterVariants &
  Pick<InputVariants, 'variant'> & {
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    addDisabled?: boolean;
    reduceDisabled?: boolean;
    manualDisabled?: boolean;
    className?: string;
  };

export const Counter = ({
  value,
  onChange,
  min,
  max,
  step = 1,
  size = 'md',
  variant: localVariant,
  fullWidth = false,
  disabled: localDisabled,
  addDisabled = false,
  reduceDisabled = false,
  manualDisabled = false,
  className,
}: CounterProps) => {
  const ctx = useFieldContext();
  const isInvalid = ctx?.invalid ?? false;
  const isDisabled = localDisabled ?? ctx?.disabled;
  const variant = localVariant ?? ctx?.variant;

  const styles = counterStyles({ size, fullWidth });

  const clampValue = (nextValue: number) => {
    let validValue = nextValue;
    if (max !== undefined) validValue = Math.min(validValue, max);
    if (min !== undefined) validValue = Math.max(validValue, min);
    return validValue;
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const raw = event.currentTarget.value;
    if (raw === '') return;

    const parsed = Number(raw);
    if (!Number.isNaN(parsed)) {
      onChange(clampValue(parsed));
    }
  };

  const handleBlur = () => {
    if (value === undefined || Number.isNaN(value)) {
      onChange(clampValue(min ?? 0));
    }
  };

  const isReduceDisabled = isDisabled || reduceDisabled || (min !== undefined && value <= min);
  const isAddDisabled = isDisabled || addDisabled || (max !== undefined && value >= max);

  return (
    <div className={styles.base({ className })}>
      <IconButton
        type="button"
        variant="secondary"
        size={size}
        icon="MinusIcon"
        disabled={isReduceDisabled}
        onClick={() => onChange(clampValue(value - step))}
        aria-label="Уменьшить значение"
      />

      <Input
        type="number"
        variant={variant}
        size={size}
        textAlign="center"
        validation={isInvalid ? 'invalid' : undefined}
        min={min}
        max={max}
        step={step}
        value={value ?? ''}
        onChange={handleInputChange}
        onBlur={handleBlur}
        disabled={isDisabled || manualDisabled}
        className={styles.input()}
      />

      <IconButton
        type="button"
        variant="secondary"
        size={size}
        icon="PlusIcon"
        disabled={isAddDisabled}
        onClick={() => onChange(clampValue(value + step))}
        aria-label="Увеличить значение"
      />
    </div>
  );
};

Counter.displayName = 'Counter';
