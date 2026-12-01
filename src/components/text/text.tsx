import { ElementType } from 'react';

import { PolymorphicProps } from '../../utils/polymorphic';

import { textStyles, TextVariants } from './text.variants';

export type TextProps<TAs extends ElementType> = PolymorphicProps<TAs, TextVariants>;

export const Text = <TAs extends ElementType = 'p'>({
  as,
  variant,
  intent,
  truncate,
  mono,
  align,
  nowrap,
  className,
  children,
  ...props
}: TextProps<TAs>) => {
  const Component = as || (variant && ['h1', 'h2', 'h3', 'h4', 'h5'].includes(variant) ? (variant as ElementType) : 'p');

  return (
    <Component className={textStyles({ variant, nowrap, mono, intent, truncate, align, className })} {...props}>
      {children}
    </Component>
  );
};
