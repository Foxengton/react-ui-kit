import { ComponentProps } from 'react';
import { Controller, FieldPath, FieldValues, useFormContext } from 'react-hook-form';

import { InputNumberField } from '../components/field';

import { getFieldErrors } from './get-field-errors';

type FormInputNumberProps<T extends FieldValues> = Omit<ComponentProps<typeof InputNumberField>, 'name' | 'value' | 'onChangeValue' | 'errors'> & {
  name: FieldPath<T>;
};

export const FormInputNumber = <T extends FieldValues>({ name, ...props }: FormInputNumberProps<T>) => {
  const {
    control,
    formState: { errors },
  } = useFormContext<T>();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange } }) => (
        <InputNumberField {...props} value={value} onChangeValue={onChange} errors={getFieldErrors(errors, name)} />
      )}
    />
  );
};
