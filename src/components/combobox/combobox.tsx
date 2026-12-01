'use client';

import {
  Combobox as HeadlessCombobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption as HeadlessComboboxOption,
  ComboboxOptions,
} from '@headlessui/react';
import { ComponentProps, useDeferredValue, useMemo, useState } from 'react';

import { useFieldContext } from '../field/field.context';
import { Icon } from '../icon';
import type { BaseSelectProps, MultiSelectProps, SingleSelectProps } from '../listbox';

import { comboboxStyles, type ComboboxVariants } from './combobox.variants';

export { HeadlessComboboxOption as ComboboxOption };

export type ComboboxProps<T> = Omit<BaseSelectProps<T>, 'variant' | 'invalid'> &
  Omit<ComboboxVariants, 'invalid'> & {
    anchor?: ComponentProps<typeof ComboboxOptions>['anchor'];
    filter?: (option: T, query: string) => boolean;
    displayValue?: (item: T) => string;
    /** Максимальное количество отображаемых пунктов в списке для защиты от лагов */
    maxOptions?: number;
    emptyMessage?: string;
    invalid?: boolean;
    className?: string;
  } & (SingleSelectProps<T> | MultiSelectProps<T>);

function defaultFilter<T>(option: T, query: string): boolean {
  return String(option).toLowerCase().includes(query);
}

function defaultDisplayValue<T>(option: T): string {
  if (option === null || option === undefined) return '';
  return String(option);
}

export function Combobox<T>({
  displayValue = defaultDisplayValue,
  filter = defaultFilter,
  children,
  options,
  className,
  name,
  value,
  placeholder = 'Поиск или выбор...',
  disabled: localDisabled,
  invalid: localInvalid,
  onChange,
  anchor = 'bottom',
  variant: localVariant,
  size,
  multiple,
  maxOptions = 50,
  emptyMessage = 'Ничего не найдено',
  ...props
}: ComboboxProps<T>) {
  const ctx = useFieldContext();
  const invalid = localInvalid ?? ctx?.invalid;
  const disabled = localDisabled ?? ctx?.disabled;
  const variant = localVariant ?? ctx?.variant;

  const [query, setQuery] = useState('');
  // Отложенное значение для плавного ввода без блокировки интерфейса на больших списках
  const deferredQuery = useDeferredValue(query);

  const styles = comboboxStyles({ variant, size, invalid });

  const filtered = useMemo(() => {
    const trimmed = deferredQuery.trim().toLowerCase();
    if (!trimmed) return options;
    return options.filter(option => filter(option, trimmed));
  }, [options, deferredQuery, filter]);

  const visibleOptions = useMemo(() => filtered.slice(0, maxOptions), [filtered, maxOptions]);
  const hiddenCount = filtered.length - visibleOptions.length;

  const formatInputDisplay = (selected: unknown): string => {
    if (selected === null || selected === undefined) return '';
    if (Array.isArray(selected)) {
      return selected.length > 0 ? `Выбрано: ${selected.length}` : '';
    }
    return displayValue(selected as T);
  };

  return (
    <HeadlessCombobox
      immediate
      value={value}
      onChange={onChange as (val: unknown) => void}
      disabled={disabled}
      multiple={multiple as boolean}
      name={name}
      onClose={() => setQuery('')}
      {...props}
    >
      <div className={styles.wrapper({ className })}>
        <ComboboxInput
          className={styles.input()}
          autoComplete="off"
          placeholder={placeholder}
          displayValue={formatInputDisplay}
          onChange={e => setQuery(e.target.value)}
        />
        <ComboboxButton className={styles.iconButton()} aria-label="Открыть список">
          <Icon icon="ChevronDownIcon" size="sm" className={styles.icon()} />
        </ComboboxButton>
      </div>

      <ComboboxOptions anchor={anchor} className={styles.options()}>
        {visibleOptions.length === 0 ? (
          <div className={styles.empty()}>{emptyMessage}</div>
        ) : (
          <>
            {visibleOptions.map((option, index) => {
              const key = `${name || 'combobox'}_${index}`;

              if (children) return children(option, key);

              return (
                <HeadlessComboboxOption key={key} value={option} className={styles.option()}>
                  <span className="truncate">{displayValue(option)}</span>
                  <Icon icon="CheckIcon" size="sm" className={styles.optionCheck()} />
                </HeadlessComboboxOption>
              );
            })}

            {hiddenCount > 0 && (
              <div className={styles.limitHint()}>
                Показаны первые {maxOptions} из {filtered.length}. Уточните запрос...
              </div>
            )}
          </>
        )}
      </ComboboxOptions>
    </HeadlessCombobox>
  );
}

Combobox.displayName = 'Combobox';
