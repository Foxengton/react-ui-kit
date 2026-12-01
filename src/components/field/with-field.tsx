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
    const controlProps = { ...restProps } as Record<string, unknown>;

    const isRequired = Boolean(required);

    // Дописываем * к placeholder только если он реально передан (у Input, Listbox и т.д.)
    if (!label && isRequired && typeof controlProps.placeholder === 'string' && !controlProps.placeholder.endsWith('*'))
      controlProps.placeholder = `${controlProps.placeholder}*`;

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
        <Control {...(controlProps as TProps)} />
      </FieldBuilder>
    );
  };

  WrappedField.displayName = `${Control.displayName || Control.name || 'Control'}Field`;
  return WrappedField;
}
