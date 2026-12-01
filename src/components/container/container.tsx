import { ElementType } from 'react';
import { tv, type VariantProps } from 'tailwind-variants';

import { PolymorphicProps } from '../../utils/polymorphic';

const containerVariants = tv({
  base: 'mx-auto w-full',
  variants: {
    maxWidth: {
      sm: 'max-w-screen-sm', // 640px
      md: 'max-w-screen-md', // 768px
      lg: 'max-w-screen-lg', // 1024px
      xl: 'max-w-screen-xl', // 1280px
      '2xl': 'max-w-screen-2xl', // 1536px
      full: 'max-w-full',
    },
    disableGutters: {
      true: 'px-0',
      false: 'px-1 sm:px-2 lg:px-4',
    },
  },
  defaultVariants: {
    maxWidth: '2xl',
    disableGutters: false,
  },
});

type ContainerOwnProps = VariantProps<typeof containerVariants> & {
  theme?: 'light' | 'dark';
};

export type ContainerProps<TAs extends ElementType = 'div'> = PolymorphicProps<TAs, ContainerOwnProps>;

/**
 * Центрирующий контейнер с ограничением ширины и поддержкой локального переопределения темы (`light` | `dark`).
 */
export function Container<TAs extends ElementType = 'div'>({
  as,
  children,
  theme,
  className,
  maxWidth,
  disableGutters,
  ...props
}: ContainerProps<TAs>) {
  const Component = as || 'div';

  return (
    <Component
      data-theme={theme}
      className={containerVariants({
        maxWidth,
        disableGutters,
        className: [theme && 'text-theme-primary', className],
      })}
      {...props}
    >
      {children}
    </Component>
  );
}
