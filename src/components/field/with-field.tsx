import { ComponentType } from 'react';

import { FieldBuilder, FieldBuilderProps } from './field-presets';

export type FieldControlProps<TProps> = Omit<FieldBuilderProps, 'children' | 'onChange' | 'value'> & Omit<TProps, 'variant' | 'invalid'>;

export function withField<TProps extends object>(Control: ComponentType<TProps>, defaultLayout?: FieldBuilderProps['layout']) {
  const WrappedField = ({
    label,
    description,
    errors,
    required,
    layout = defaultLayout,
    full,
    disabled,
    variant,
    className,
    ...restProps
  }: FieldControlProps<TProps>) => {
    const isRequired = Boolean(required);
    const rawPlaceholder = (restProps as Record<string, unknown>).placeholder;

    // Дописываем * к placeholder только если он реально передан (у Input, Listbox и т.д.)
    const shouldAppendAsterisk = !label && isRequired && typeof rawPlaceholder === 'string' && !rawPlaceholder.endsWith('*');

    // Формируем новый объект пропсов, не мутируя исходные restProps
    const controlProps = (shouldAppendAsterisk ? { ...restProps, placeholder: `${rawPlaceholder}*` } : restProps) as TProps;

    return (
      <FieldBuilder
        label={label}
        description={description}
        errors={errors}
        required={isRequired}
        variant={variant}
        layout={layout}
        full={full}
        disabled={disabled}
        className={className}
      >
        <Control {...controlProps} />
      </FieldBuilder>
    );
  };

  WrappedField.displayName = `${Control.displayName || Control.name || 'Control'}Field`;
  return WrappedField;
}
