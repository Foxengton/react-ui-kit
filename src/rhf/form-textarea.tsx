import { ComponentProps } from 'react';
import { FieldPath, FieldValues, useFormContext } from 'react-hook-form';

import { TextareaField } from '../components/field';

import { getFieldErrors } from './get-field-errors';

type FormTextareaProps<T extends FieldValues> = Omit<ComponentProps<typeof TextareaField>, 'name' | 'errors'> & {
  name: FieldPath<T>;
};

export const FormTextarea = <T extends FieldValues>({ name, ...props }: FormTextareaProps<T>) => {
  const {
    register,
    formState: { errors },
  } = useFormContext<T>();

  return <TextareaField {...props} {...register(name)} errors={getFieldErrors(errors, name)} />;
};
