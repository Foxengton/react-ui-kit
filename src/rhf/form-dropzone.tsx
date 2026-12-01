import { ComponentProps } from 'react';
import { Controller, FieldPath, FieldValues, useFormContext } from 'react-hook-form';

import { FileDropzoneField } from '../components/field';

import { getFieldErrors } from './get-field-errors';

type FormDropzoneProps<T extends FieldValues> = Omit<ComponentProps<typeof FileDropzoneField>, 'name' | 'fileName' | 'onFileSelect' | 'errors'> & {
  name: FieldPath<T>;
};

const isFile = (val: unknown): val is File => typeof File !== 'undefined' && val instanceof File;

export const FormDropzone = <T extends FieldValues>({ name, ...props }: FormDropzoneProps<T>) => {
  const {
    control,
    formState: { errors },
  } = useFormContext<T>();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange } }) => {
        const fileName = isFile(value) ? value.name : undefined;

        return <FileDropzoneField {...props} fileName={fileName} onFileSelect={file => onChange(file)} errors={getFieldErrors(errors, name)} />;
      }}
    />
  );
};
