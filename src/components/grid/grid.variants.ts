import { tv, VariantProps } from 'tailwind-variants';

import { layoutVariants } from '../../lib/layout.variants';

import { GridColsValue, GridSpanValue, ResponsiveValue } from './grid.responsive';

export const gridStyles = tv({
  extend: layoutVariants,
  base: 'grid min-w-0 w-full',
  defaultVariants: {
    gap: 2,
  },
});

export type GridVariants = VariantProps<typeof gridStyles> & {
  cols?: ResponsiveValue<GridColsValue> | 'custom';
};

export const gridItemStyles = tv({
  base: 'min-w-0',
});

export type GridItemVariants = {
  span?: ResponsiveValue<GridSpanValue>;
};
