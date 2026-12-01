import { ComponentProps } from 'react';
import { Controller, FieldPath, FieldValues, useFormContext } from 'react-hook-form';

import { CheckboxField } from '../components/field';

import { getFieldErrors } from './get-field-errors';

type FormCheckboxProps<T extends FieldValues> = Omit<ComponentProps<typeof CheckboxField>, 'name' | 'checked' | 'onChange' | 'errors'> & {
  name: FieldPath<T>;
};

export const FormCheckbox = <T extends FieldValues>({ name, ...props }: FormCheckboxProps<T>) => {
  const {
    control,
    formState: { errors },
  } = useFormContext<T>();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange } }) => (
        <CheckboxField {...props} checked={!!value} onChange={onChange} errors={getFieldErrors(errors, name)} />
      )}
    />
  );
};
