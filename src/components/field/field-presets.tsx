'use client';

import { ReactNode, ComponentPropsWithoutRef } from 'react';

import { Description, ErrorMessage, Field, Label } from './field';

export interface FieldBuilderProps extends Omit<ComponentPropsWithoutRef<typeof Field>, 'children' | 'as'> {
  label?: ReactNode;
  description?: ReactNode;
  errors?: string[];
  required?: boolean;
  children: ReactNode;
}

export const FieldBuilder = ({ label, description, errors, invalid = false, children, ...props }: FieldBuilderProps) => {
  const isInvalid = Boolean(invalid || errors?.length);

  return (
    <Field invalid={isInvalid} {...props}>
      {label && <Label>{label}</Label>}

      {children}

      {description && <Description>{description}</Description>}
      {errors && errors.map((error, index) => <ErrorMessage key={`error-message-${index}`}>{error}</ErrorMessage>)}
    </Field>
  );
};

FieldBuilder.displayName = 'FieldBuilder';
