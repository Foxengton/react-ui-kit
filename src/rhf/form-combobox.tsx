import { Controller, FieldPath, FieldValues, useFormContext } from 'react-hook-form';

import { ComboboxField, DistributiveOmit } from '../components/field';

import { getFieldErrors } from './get-field-errors';

type FormComboboxProps<TFieldValues extends FieldValues, TOption> = DistributiveOmit<
  Parameters<typeof ComboboxField<TOption>>[number],
  'name' | 'value' | 'onChange' | 'errors'
> & {
  name: FieldPath<TFieldValues>;
  valueKey?: keyof TOption;
  labelKey?: keyof TOption;
};

export function FormCombobox<TFieldValues extends FieldValues, TOption>({
  name,
  valueKey,
  labelKey,
  options,
  displayValue,
  ...props
}: FormComboboxProps<TFieldValues, TOption>) {
  const {
    control,
    formState: { errors },
  } = useFormContext<TFieldValues>();

  const resolvedDisplayValue = displayValue ?? (labelKey ? (opt: TOption) => String(opt?.[labelKey] ?? '') : undefined);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange } }) => {
        const selectedOption = valueKey ? (options as readonly TOption[])?.find(opt => opt[valueKey] === value) : value;

        const handleChange = (next: TOption | null) => {
          if (valueKey) {
            onChange(next ? next[valueKey] : undefined);
          } else {
            onChange(next);
          }
        };

        return (
          <ComboboxField
            {...(props as any)}
            options={options}
            value={selectedOption}
            onChange={handleChange}
            displayValue={resolvedDisplayValue}
            errors={getFieldErrors(errors, name)}
          />
        );
      }}
    />
  );
}
