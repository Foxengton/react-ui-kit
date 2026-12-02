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
  options = [],
  displayValue,
  ...props
}: FormComboboxProps<TFieldValues, TOption>) {
  const {
    control,
    formState: { errors },
  } = useFormContext<TFieldValues>();

  // Защита от `undefined`/`null` при асинхронной загрузке: дефолт `= []` покрывает только `undefined`, поэтому `?? []` нужен для `null`.
  const resolvedOptions = options ?? [];

  const resolvedDisplayValue = displayValue ?? (labelKey ? (opt: TOption) => String(opt?.[labelKey] ?? '') : undefined);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange } }) => {
        const fieldErrors = getFieldErrors(errors, name);

        if (props.multiple) {
          const selectedOptions = valueKey ? resolvedOptions.filter(opt => Array.isArray(value) && value.includes(opt[valueKey])) : value;

          const handleMultiChange = (next: TOption[]) => {
            if (valueKey) {
              onChange(next.map(option => option[valueKey]));
            } else {
              onChange(next);
            }
          };

          return (
            <ComboboxField
              {...props}
              options={resolvedOptions}
              value={selectedOptions}
              onChange={handleMultiChange}
              displayValue={resolvedDisplayValue}
              errors={fieldErrors}
            />
          );
        }

        const selectedOption = valueKey ? resolvedOptions.find(opt => opt[valueKey] === value) : value;

        const handleChange = (next: TOption | null) => {
          if (valueKey) {
            onChange(next ? next[valueKey] : undefined);
          } else {
            onChange(next);
          }
        };

        return (
          <ComboboxField
            {...props}
            options={resolvedOptions}
            value={selectedOption}
            onChange={handleChange}
            displayValue={resolvedDisplayValue}
            errors={fieldErrors}
          />
        );
      }}
    />
  );
}
