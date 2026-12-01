import { ElementType } from 'react';

import { PolymorphicProps } from '../../utils/polymorphic';

import { COLS_CLASSES, resolveResponsiveClasses, SPAN_CLASSES } from './grid.responsive';
import { gridItemStyles, GridItemVariants, gridStyles, GridVariants } from './grid.variants';

export type GridProps<TAs extends ElementType = 'div'> = PolymorphicProps<TAs, GridVariants>;

export const Grid = <TAs extends ElementType = 'div'>({ children, cols = 1, align, justify, gap, as, className, ...props }: GridProps<TAs>) => {
  const Component = as || 'div';
  const colsClass = cols === 'custom' ? '' : resolveResponsiveClasses(cols, COLS_CLASSES, 1);

  return (
    <Component className={gridStyles({ gap, align, justify, className: [colsClass, className] })} {...props}>
      {children}
    </Component>
  );
};

export type GridItemProps<TAs extends ElementType = 'div'> = PolymorphicProps<TAs, GridItemVariants>;

export const GridItem = <TAs extends ElementType = 'div'>({ children, span = 1, as, className, ...props }: GridItemProps<TAs>) => {
  const Component = as || 'div';
  const spanClass = resolveResponsiveClasses(span, SPAN_CLASSES, 1);

  return (
    <Component className={gridItemStyles({ className: [spanClass, className] })} {...props}>
      {children}
    </Component>
  );
};

Grid.displayName = 'Grid';
GridItem.displayName = 'GridItem';
