'use client';

import { type ReactElement, useContext } from 'react';

import { Button, ButtonGroupContext, type ButtonProps, type ButtonVariants } from '../button';
import { Icon, type IconName, iconStyles, type IconVariants } from '../icon';

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

const buttonToIconSizeMap: Record<NonNullable<ButtonVariants['size']>, NonNullable<IconVariants['size']>> = {
  sm: 'sm', // 16px
  md: 'sm', // 16px
  lg: 'md', // 20px
  xl: 'md', // 20px
};

export type IconButtonProps = DistributiveOmit<ButtonProps, 'startIcon' | 'endIcon'> & {
  outline?: boolean;
  icon: IconName | ReactElement;
  iconPosition?: 'start' | 'end';
};

export function IconButton({ icon, outline, size, disabled, loading, iconPosition = 'start', variant, ...props }: IconButtonProps) {
  const ctx = useContext(ButtonGroupContext);
  const effectiveSize = size || ctx?.size || 'sm';
  const effectiveVariant = variant || ctx?.variant || 'ghost';
  const iconSize = buttonToIconSizeMap[effectiveSize];
  const isDisabled = disabled || loading;

  const iconComponent =
    typeof icon === 'string' ? (
      <Icon icon={icon} outline={outline} size={iconSize} disabled={isDisabled} />
    ) : (
      <span
        aria-hidden="true"
        className={iconStyles({
          size: iconSize,
          disabled: isDisabled,
          className: 'inline-flex shrink-0 items-center justify-center [&>svg]:size-full',
        })}
      >
        {icon}
      </span>
    );

  return (
    <Button
      variant={effectiveVariant}
      size={effectiveSize}
      disabled={disabled}
      loading={loading}
      startIcon={!loading && iconPosition === 'start' ? iconComponent : undefined}
      endIcon={!loading && iconPosition === 'end' ? iconComponent : undefined}
      {...(props as ButtonProps)}
    />
  );
}

IconButton.displayName = 'IconButton';
