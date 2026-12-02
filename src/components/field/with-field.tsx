import { ComponentType, Ref } from 'react';

import { DistributiveOmit } from '../../utils/distributive-omit';

import { FieldBuilder, FieldBuilderProps } from './field-presets';

export type FieldControlProps<TProps> = Omit<FieldBuilderProps, 'children' | 'onChange' | 'value'> &
  DistributiveOmit<TProps, 'variant' | 'invalid'> & {
    /** Ref на DOM-элемент оборачиваемого контрола (React 19: передаётся как обычный проп, без forwardRef). */
    ref?: Ref<unknown>;
  };

export function withField<TProps extends object>(Control: ComponentType<TProps>, defaultLayout?: FieldBuilderProps['layout']) {
  // React 19: ref — обычный проп. Расширяем тип контрола, т.к. TProps может не содержать ref.
  const ControlWithRef = Control as ComponentType<TProps & { ref?: Ref<unknown> }>;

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
    ref,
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
        <ControlWithRef {...controlProps} ref={ref} />
      </FieldBuilder>
    );
  };

  WrappedField.displayName = `${Control.displayName || Control.name || 'Control'}Field`;
  return WrappedField;
}
