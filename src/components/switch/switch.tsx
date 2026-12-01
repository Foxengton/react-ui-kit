'use client';

import { Switch as HeadlessSwitch, type SwitchProps as HeadlessSwitchProps } from '@headlessui/react';
import { useState } from 'react';

import { useFieldContext } from '../field/field.context';

import { switchStyles, type SwitchVariants } from './switch.variants';

export type SwitchProps = Omit<HeadlessSwitchProps<'button'>, 'className' | 'children'> &
  SwitchVariants & {
    className?: string;
  };

export function Switch({
  size,
  invalid: localInvalid,
  checked: controlledChecked,
  defaultChecked = false,
  disabled: localDisabled,
  onChange,
  className,
  ...props
}: SwitchProps) {
  const ctx = useFieldContext();
  const isInvalid = localInvalid ?? ctx?.invalid ?? false;
  const isDisabled = localDisabled ?? ctx?.disabled ?? false;

  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = controlledChecked !== undefined;
  const isChecked = isControlled ? controlledChecked : internalChecked;

  const handleChange = (nextValue: boolean) => {
    if (!isControlled) {
      setInternalChecked(nextValue);
    }
    onChange?.(nextValue);
  };

  const styles = switchStyles({ size, invalid: isInvalid });

  return (
    <HeadlessSwitch disabled={isDisabled} checked={isChecked} onChange={handleChange} className={styles.track({ className })} {...props}>
      <span aria-hidden="true" className={styles.thumb()} />
    </HeadlessSwitch>
  );
}

Switch.displayName = 'Switch';
