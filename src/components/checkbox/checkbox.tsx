'use client';

import { Checkbox as HeadlessCheckbox } from '@headlessui/react';
import { ComponentPropsWithRef } from 'react';

import { useFieldContext } from '../field/field.context';

import { checkboxStyles, type CheckboxVariants } from './checkbox.variants';

export type CheckboxProps = Omit<ComponentPropsWithRef<typeof HeadlessCheckbox>, 'className' | 'children'> &
  CheckboxVariants & {
    className?: string;
  };

export function Checkbox({ className, variant: localVariant, size, disabled: localDisabled, invalid: localInvalid, ...props }: CheckboxProps) {
  const ctx = useFieldContext();
  const invalid = localInvalid ?? ctx?.invalid;
  const disabled = localDisabled ?? ctx?.disabled;
  const variant = localVariant ?? ctx?.variant;

  const styles = checkboxStyles({ variant, size, invalid });

  return (
    <HeadlessCheckbox disabled={disabled} className={styles.base({ className })} {...props}>
      {/* Галочка (обычный выбор) */}
      <svg
        className={styles.icon({ className: 'group-data-checked:opacity-100 group-data-indeterminate:hidden' })}
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
      >
        <path d="M3 7.5L5.75 10.25L11 3.75" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      {/* Минус (частичный выбор / indeterminate) */}
      <svg
        className={styles.icon({ className: 'hidden group-data-indeterminate:block group-data-indeterminate:opacity-100' })}
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
      >
        <path d="M3.5 7H10.5" strokeWidth={2.2} strokeLinecap="round" />
      </svg>
    </HeadlessCheckbox>
  );
}

Checkbox.displayName = 'Checkbox';
