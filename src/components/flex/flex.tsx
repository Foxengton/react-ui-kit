'use client';

import { ElementType } from 'react';
import { tv, type VariantProps } from 'tailwind-variants';

import { layoutVariants } from '../../lib/layout.variants';
import { PolymorphicProps } from '../../utils/polymorphic';

export const flexStyles = tv({
  extend: layoutVariants,
  base: 'flex min-w-0', // min-w-0 по дефолту защищает флекс-элементы от вылета за границы
  variants: {
    direction: {
      row: 'flex-row',
      col: 'flex-col',
      'row-reverse': 'flex-row-reverse',
      'col-reverse': 'flex-col-reverse',
    },
    wrap: {
      true: 'flex-wrap',
      false: 'flex-nowrap',
    },
    /** Быстрая утилита для растягивания на всю доступную ширину */
    fullWidth: {
      true: 'w-full',
    },
  },
  defaultVariants: {
    direction: 'row',
    gap: 2,
    wrap: false,
  },
});

export type FlexVariants = VariantProps<typeof flexStyles>;

export type FlexProps<TAs extends ElementType = 'div'> = PolymorphicProps<TAs, FlexVariants>;

/**
 * Flex — атомарный компонент раскладки (Layout), инкапсулирующий
 * флекс-контейнеры и управляющий выравниванием элементов.
 */
export const Flex = <TAs extends ElementType = 'div'>({
  as,
  direction,
  align,
  justify,
  gap,
  wrap,
  fullWidth,
  className,
  children,
  ...props
}: FlexProps<TAs>) => {
  const Component = as || 'div';

  return (
    <Component
      className={flexStyles({
        direction,
        align,
        justify,
        gap,
        wrap,
        fullWidth,
        className,
      })}
      {...props}
    >
      {children}
    </Component>
  );
};

Flex.displayName = 'Flex';
