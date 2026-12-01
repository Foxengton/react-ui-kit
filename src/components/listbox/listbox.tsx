'use client';

import { Listbox as HeadlessListbox, ListboxButton, ListboxOption as HeadlessListboxOption, ListboxOptions } from '@headlessui/react';
import { ComponentProps, Fragment, ReactNode } from 'react';

import { useFieldContext } from '../field/field.context';
import { Icon } from '../icon';

import { listboxStyles, type ListboxVariants } from './listbox.variants';

export type BaseSelectProps<T> = {
  options: readonly T[];
  children?: (option: NoInfer<T>, key: string) => ReactNode;
  defaultValue?: NoInfer<T>;
  placeholder?: string;
  className?: string;
  name?: string;
  disabled?: boolean;
  invalid?: boolean;
} & Omit<ListboxVariants, 'invalid'>;

export type SingleSelectProps<T> = {
  multiple?: false;
  value?: NoInfer<T>;
  onChange?: (value: NoInfer<T>) => void;
};

export type MultiSelectProps<T> = {
  multiple: true;
  value?: NoInfer<T>[];
  onChange?: (value: NoInfer<T>[]) => void;
};

export type ListboxProps<T> = BaseSelectProps<T> & {
  anchor?: ComponentProps<typeof ListboxOptions>['anchor'];
  displayValue?: (item: T) => ReactNode;
} & (SingleSelectProps<T> | MultiSelectProps<T>);

function defaultDisplayValue<T>(option: T): ReactNode {
  if (option === null || option === undefined) return '';
  return String(option);
}

export { HeadlessListboxOption as ListboxOption };

export function Listbox<T>({
  displayValue = defaultDisplayValue,
  children,
  options,
  name,
  value,
  placeholder = 'Выберите значение...',
  anchor = 'bottom',
  onChange,
  variant: localVariant,
  size,
  multiline,
  invalid: localInvalid,
  className,
  multiple,
  disabled: localDisabled,
  ...props
}: ListboxProps<T>) {
  const ctx = useFieldContext();
  const invalid = localInvalid ?? ctx?.invalid;
  const disabled = localDisabled ?? ctx?.disabled;
  const variant = localVariant ?? ctx?.variant;

  const styles = listboxStyles({ variant, size, multiline, invalid });

  const renderDisplayValues = () => {
    if (value === undefined || value === null || (Array.isArray(value) && value.length === 0)) {
      return <span className={styles.placeholder()}>{placeholder}</span>;
    }

    if (Array.isArray(value)) {
      const rendered = value.map(v => displayValue(v));
      const isPrimitiveList = rendered.every(item => typeof item === 'string' || typeof item === 'number');

      if (isPrimitiveList) {
        return <span className={styles.valueText()}>{rendered.join(', ')}</span>;
      }

      return rendered.map((node, idx) => <Fragment key={idx}>{node}</Fragment>);
    }

    const single = displayValue(value);
    return typeof single === 'string' || typeof single === 'number' ? <span className={styles.valueText()}>{single}</span> : single;
  };

  return (
    <HeadlessListbox value={value} name={name} onChange={onChange as (val: unknown) => void} multiple={multiple} disabled={disabled} {...props}>
      <ListboxButton className={styles.button({ className })}>
        <div className={styles.buttonContainer()}>{renderDisplayValues()}</div>
        <Icon icon="ChevronDownIcon" size="sm" className={styles.icon()} />
      </ListboxButton>

      <ListboxOptions anchor={anchor} className={styles.options()}>
        {options.map((option, index) => {
          const key = `${name || 'listbox'}_${index}`;

          if (children) return children(option, key);

          return (
            <HeadlessListboxOption key={key} value={option} className={styles.option()}>
              <span className={styles.optionText()}>{displayValue(option)}</span>
              <Icon icon="CheckIcon" size="sm" className={styles.optionCheck()} />
            </HeadlessListboxOption>
          );
        })}
      </ListboxOptions>
    </HeadlessListbox>
  );
}

Listbox.displayName = 'Listbox';
