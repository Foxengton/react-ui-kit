'use client';

import { Textarea as HeadlessTextarea } from '@headlessui/react';
import { ComponentPropsWithRef } from 'react';

import { useFieldContext } from '../field/field.context';

import { textareaStyles, type TextareaVariants } from './textarea.variants';

export type TextareaProps = Omit<ComponentPropsWithRef<typeof HeadlessTextarea<'textarea'>>, 'className'> &
  TextareaVariants & {
    className?: string;
    onChangeValue?: (value?: string) => void;
  };

export const Textarea = ({
  className,
  size,
  resize,
  variant: localVariant,
  validation: localValidation,
  required: localRequired,
  disabled: localDisabled,
  autoComplete = 'off',
  rows = 3,
  onChange,
  onChangeValue,
  ...props
}: TextareaProps) => {
  const ctx = useFieldContext();
  const required = localRequired ?? ctx?.required;
  const isDisabled = localDisabled ?? ctx?.disabled;
  const variant = localVariant ?? ctx?.variant;

  const effectiveValidation = localValidation ?? (ctx?.invalid ? 'invalid' : undefined);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.(e);

    const currentValue = e.currentTarget.value;
    onChangeValue?.(currentValue || undefined);
  };

  return (
    <HeadlessTextarea
      rows={rows}
      disabled={isDisabled}
      required={required}
      autoComplete={autoComplete}
      className={textareaStyles({
        variant,
        size,
        resize,
        validation: effectiveValidation,
        className,
      })}
      onChange={handleChange}
      {...props}
    />
  );
};

Textarea.displayName = 'Textarea';
