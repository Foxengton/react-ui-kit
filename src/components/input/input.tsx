'use client';

import { Input as HeadlessInput } from '@headlessui/react';
import { ComponentPropsWithRef, ReactNode } from 'react';

import { useFieldContext } from '../field/field.context';

import { inputStyles, type InputVariants } from './input.variants';

export type InputProps = Omit<ComponentPropsWithRef<typeof HeadlessInput<'input'>>, 'className' | 'size'> &
  InputVariants & {
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    className?: string;
    onChangeValue?: (value?: string) => void;
  };

export const Input = ({
  leftIcon,
  rightIcon,
  className,
  variant: localVariant,
  size,
  textAlign,
  validation: localValidation,
  required: localRequired,
  disabled: localDisabled,
  autoComplete = 'off',
  onChange,
  onChangeValue,
  ...props
}: InputProps) => {
  const ctx = useFieldContext();
  const variant = localVariant ?? ctx?.variant;
  const required = localRequired ?? ctx?.required;
  const disabled = localDisabled ?? ctx?.disabled;
  const validation = localValidation ?? (ctx?.invalid ? 'invalid' : undefined);

  const styles = inputStyles({
    variant,
    size,
    validation,
    textAlign,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e);

    const currentValue = e.currentTarget.value;
    onChangeValue?.(currentValue || undefined);
  };

  // Если проп value передан (даже как undefined), принудительно держим строку '' для controlled-режима
  const controlledProps = 'value' in props ? { value: props.value ?? '' } : {};

  return (
    <div className={styles.wrapper({ className })}>
      {leftIcon && <div className={styles.iconLeft()}>{leftIcon}</div>}

      <HeadlessInput
        autoComplete={autoComplete}
        disabled={disabled}
        required={required}
        className={styles.input()}
        onChange={handleChange}
        {...props}
        {...controlledProps}
      />

      {rightIcon && <div className={styles.iconRight()}>{rightIcon}</div>}
    </div>
  );
};

Input.displayName = 'Input';
