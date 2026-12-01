'use client';

import { createContext, ElementType, useMemo } from 'react';
import { tv, type VariantProps } from 'tailwind-variants';

import { PolymorphicProps } from '../../utils/polymorphic';

import { ButtonVariants } from './button.variants';

// ===== CONTEXT ===== //
export interface ButtonGroupContextValue {
  size?: ButtonVariants['size'];
  variant?: ButtonVariants['variant'];
}

export const ButtonGroupContext = createContext<ButtonGroupContextValue | null>(null);

// ===== VARIANTS ===== //
export const buttonGroupStyles = tv({
  base: 'inline-flex items-stretch isolation-auto',
  variants: {
    orientation: {
      horizontal: 'flex-row',
      vertical: 'flex-col',
    },
    attached: {
      true: 'gap-0 rounded-sm [&>*:not(:first-child):not(:last-child)]:rounded-none',
      false: 'gap-2',
    },
    wrap: {
      true: 'flex-wrap',
      false: 'flex-nowrap',
    },
  },
  compoundVariants: [
    {
      orientation: 'horizontal',
      attached: true,
      className: '[&>*:first-child]:rounded-r-none [&>*:last-child]:rounded-l-none',
    },
    {
      orientation: 'vertical',
      attached: true,
      className: '[&>*:first-child]:rounded-b-none [&>*:last-child]:rounded-t-none',
    },
  ],
  defaultVariants: {
    orientation: 'horizontal',
    attached: false,
  },
});

export type ButtonGroupVariants = VariantProps<typeof buttonGroupStyles>;

// ===== COMPONENTS ===== //
export type ButtonGroupProps<TAs extends ElementType = 'div'> = PolymorphicProps<
  TAs,
  ButtonGroupVariants & {
    size?: ButtonVariants['size'];
    variant?: ButtonVariants['variant'];
  }
>;

export const ButtonGroup = <TAs extends ElementType = 'div'>({
  as,
  children,
  size,
  variant,
  orientation,
  attached,
  className,
  wrap,
  ...props
}: ButtonGroupProps<TAs>) => {
  const Component = as || 'div';

  const contextValue = useMemo(() => ({ size, variant }) satisfies ButtonGroupContextValue, [size, variant]);

  return (
    <ButtonGroupContext.Provider value={contextValue}>
      <Component role="group" className={buttonGroupStyles({ orientation, attached, className, wrap })} {...props}>
        {children}
      </Component>
    </ButtonGroupContext.Provider>
  );
};
