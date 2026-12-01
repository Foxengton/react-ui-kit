'use client';

import {
  Radio as HeadlessRadio,
  RadioGroup as HeadlessRadioGroup,
  type RadioGroupProps as HeadlessRadioGroupProps,
  type RadioProps as HeadlessRadioProps,
} from '@headlessui/react';
import { createContext, ReactNode, useContext } from 'react';

import { Field, Label } from '../field';
import { useFieldContext } from '../field/field.context';

import { radioStyles, type RadioVariants } from './radio-group.variants';

type RadioGroupContextValue = {
  variant?: RadioVariants['variant'];
  size?: RadioVariants['size'];
  invalid?: boolean;
  disabled?: boolean;
};

const RadioGroupContext = createContext<RadioGroupContextValue>({});

// --- Подкомпонент Radio (Кружочек) ---
export type RadioProps<T = string> = Omit<HeadlessRadioProps<'span'>, 'className' | 'children' | 'value'> &
  Pick<RadioVariants, 'variant' | 'size' | 'invalid'> & {
    value: T;
    className?: string;
  };

export function Radio<T = string>({
  className,
  variant: localVariant,
  disabled: localDisabled,
  size: localSize,
  invalid: localInvalid,
  value,
  ...props
}: RadioProps<T>) {
  const groupCtx = useContext(RadioGroupContext);
  const fieldCtx = useFieldContext();

  const variant = localVariant ?? fieldCtx?.variant ?? groupCtx.variant;
  const size = localSize ?? groupCtx.size;
  const invalid = localInvalid ?? groupCtx.invalid ?? fieldCtx?.invalid;
  const disabled = localDisabled ?? groupCtx?.disabled;

  const styles = radioStyles({
    variant,
    size,
    invalid,
  });

  return (
    <HeadlessRadio disabled={disabled} value={value as string} className={styles.radio({ className })} {...props}>
      <span aria-hidden="true" className={styles.dot()} />
    </HeadlessRadio>
  );
}

// --- Подкомпонент RadioOption (Строка с лейблом) ---
export type RadioOptionProps<T = string> = {
  value: T;
  disabled?: boolean;
  children?: ReactNode;
  className?: string;
} & Pick<RadioVariants, 'variant' | 'size'>;

export function RadioOption<T = string>({ value, disabled, children, className, variant, size }: RadioOptionProps<T>) {
  const styles = radioStyles();

  return (
    <Field layout="checkbox" disabled={disabled} className={className}>
      {children && <Label className={styles.optionLabel()}>{children}</Label>}
      <Radio<T> value={value} variant={variant} size={size} disabled={disabled} />
    </Field>
  );
}

// --- Главный компонент RadioGroup ---
export type RadioGroupProps<TOption = unknown, TValue = TOption> = {
  options?: readonly TOption[];
  value?: TValue;
  defaultValue?: TValue;
  onChange?: (value: TValue) => void;
  className?: string;
  children: ReactNode | ((option: TOption, index: number, array: readonly TOption[]) => ReactNode);
} & Omit<HeadlessRadioGroupProps<'div'>, 'value' | 'defaultValue' | 'onChange' | 'children' | 'className'> &
  RadioVariants;

export function RadioGroup<TOption = unknown, TValue = TOption>({
  className,
  options,
  children,
  value,
  defaultValue,
  onChange,
  variant = 'default',
  size = 'md',
  orientation = 'vertical',
  invalid: localInvalid,
  disabled: localDisabled,
  ...props
}: RadioGroupProps<TOption, TValue>) {
  const fieldCtx = useFieldContext();
  const isInvalid = localInvalid ?? fieldCtx?.invalid ?? false;
  const isDisabled = localDisabled ?? fieldCtx?.disabled ?? false;

  const styles = radioStyles({ variant, size, orientation, invalid: isInvalid });

  return (
    <RadioGroupContext.Provider value={{ variant, size, invalid: isInvalid, disabled: isDisabled }}>
      <HeadlessRadioGroup
        value={value as string}
        defaultValue={defaultValue as string}
        onChange={onChange as (val: unknown) => void}
        className={styles.group({ className })}
        {...props}
      >
        {typeof children === 'function' && options ? options.map((option, index, array) => children(option, index, array)) : (children as ReactNode)}
      </HeadlessRadioGroup>
    </RadioGroupContext.Provider>
  );
}

Radio.displayName = 'Radio';
RadioOption.displayName = 'RadioOption';
RadioGroup.displayName = 'RadioGroup';
