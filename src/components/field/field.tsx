'use client';

import {
  Field as HeadlessField,
  FieldProps as HeadlessFieldProps,
  Label as HeadlessLabel,
  Description as HeadlessDescription,
  DescriptionProps as HeadlessDescriptionProps,
} from '@headlessui/react';
import { forwardRef, ReactNode, ComponentPropsWithRef } from 'react';

import { useFormContext } from '../form';
import { Text } from '../text';

import { FieldContext, useFieldContext } from './field.context';
import { fieldsetStyles, FieldsetVariants } from './field.variants';

export type FieldProps = Omit<HeadlessFieldProps, 'className' | 'disabled'> &
  FieldsetVariants & {
    className?: string;
    disabled?: boolean;
    invalid?: boolean;
    required?: boolean;
    variant?: 'default' | 'dark';
  };

export const Field = ({
  className,
  children,
  invalid,
  required,
  full,
  disabled: localDisabled,
  variant: localVariant,
  layout,
  ...props
}: FieldProps) => {
  const formContext = useFormContext();

  // Приоритет у локального disabled, но если форма заблокирована — поле блокируется тоже!
  const disabled = localDisabled || formContext?.disabled;
  const variant = localVariant || formContext?.variant;

  const styles = fieldsetStyles({ disabled, layout, full });

  return (
    <FieldContext.Provider value={{ styles, invalid, required, disabled, variant }}>
      <HeadlessField disabled={disabled} className={styles.base({ className })} {...props}>
        {children}
      </HeadlessField>
    </FieldContext.Provider>
  );
};

export type LabelProps = {
  required?: boolean;
  children?: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithRef<typeof HeadlessLabel>, 'children' | 'className'>;

export const Label = forwardRef<HTMLLabelElement, LabelProps>(({ required, className, children, ...props }, ref) => {
  const ctx = useFieldContext();
  if (!ctx) throw new Error('Field sub-components must be rendered within a <Field /> component');

  const isRequired = ctx.required || required;

  return (
    <Text
      as={HeadlessLabel}
      ref={ref}
      variant="label"
      intent={ctx.invalid ? 'danger' : 'none'}
      data-invalid={ctx.invalid ? '' : undefined}
      className={ctx.styles.label({ className })}
      {...props}
    >
      {children}
      {isRequired && <span className={ctx.styles.requiredStar()}>*</span>}
    </Text>
  );
});

export type DescriptionProps = Omit<HeadlessDescriptionProps, 'children' | 'className'> & {
  className?: string;
  children: ReactNode;
};

export const Description = ({ className, children, ...props }: DescriptionProps) => {
  const ctx = useFieldContext();
  if (!ctx) throw new Error('Field sub-components must be rendered within a <Field /> component');

  return (
    <Text as={HeadlessDescription} variant="description" className={ctx.styles.description({ className })} {...props}>
      {children}
    </Text>
  );
};

export const ErrorMessage = ({ className, children, ...props }: DescriptionProps) => {
  const ctx = useFieldContext();
  if (!ctx) throw new Error('Field sub-components must be rendered within a <Field /> component');

  if (!ctx.invalid) return null;

  return (
    <Text as={HeadlessDescription} variant="description" intent="danger" className={ctx.styles.error({ className })} {...props}>
      {children}
    </Text>
  );
};

Field.displayName = 'Field';
Label.displayName = 'Label';
Description.displayName = 'Description';
ErrorMessage.displayName = 'ErrorMessage';
