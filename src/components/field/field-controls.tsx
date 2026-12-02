import { DistributiveOmit } from '../../utils/distributive-omit';
import { Checkbox } from '../checkbox';
import { Combobox, ComboboxProps } from '../combobox';
import { Counter } from '../counter';
import { FileDropzone } from '../file-dropzone';
import { Input, InputNumber } from '../input';
import { Listbox, ListboxProps } from '../listbox';
import { Switch } from '../switch';
import { Textarea } from '../textarea';

import { FieldBuilder, FieldBuilderProps } from './field-presets';
import { withField } from './with-field';

export type { DistributiveOmit };

type BaseWrapperProps = Omit<FieldBuilderProps, 'children' | 'onChange' | 'value'>;

export const InputField = withField(Input);
export const InputNumberField = withField(InputNumber);
export const TextareaField = withField(Textarea);
export const CounterField = withField(Counter);
export const FileDropzoneField = withField(FileDropzone);

// Для чекбокса и свитча сразу задаём checkbox по умолчанию!
export const CheckboxField = withField(Checkbox, 'checkbox');
export const SwitchField = withField(Switch, 'checkbox');

export function ListboxField<T>({
  label,
  description,
  errors,
  required,
  layout,
  full,
  disabled,
  variant,
  className,
  ...listboxProps
}: BaseWrapperProps & DistributiveOmit<ListboxProps<T>, 'invalid'>) {
  return (
    <FieldBuilder
      label={label}
      description={description}
      errors={errors}
      required={required}
      variant={variant}
      layout={layout}
      full={full}
      disabled={disabled}
      className={className}
    >
      <Listbox {...listboxProps} />
    </FieldBuilder>
  );
}

export function ComboboxField<T>({
  label,
  description,
  errors,
  required,
  layout,
  full,
  disabled,
  variant,
  className,
  ...comboboxProps
}: BaseWrapperProps & DistributiveOmit<ComboboxProps<T>, 'invalid'>) {
  return (
    <FieldBuilder
      label={label}
      description={description}
      errors={errors}
      required={required}
      variant={variant}
      layout={layout}
      full={full}
      disabled={disabled}
      className={className}
    >
      <Combobox {...comboboxProps} />
    </FieldBuilder>
  );
}
