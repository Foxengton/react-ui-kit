import { ComponentProps } from 'react';
import { FieldPath, FieldValues, useFormContext } from 'react-hook-form';

import { InputField } from '../components/field';

import { getFieldErrors } from './get-field-errors';

type FormInputProps<T extends FieldValues> = Omit<ComponentProps<typeof InputField>, 'name' | 'errors'> & {
  name: FieldPath<T>;
};

export const FormInput = <T extends FieldValues>({ name, ...props }: FormInputProps<T>) => {
  const {
    register,
    formState: { errors },
  } = useFormContext<T>();

  return <InputField {...props} {...register(name)} errors={getFieldErrors(errors, name)} />;
};
