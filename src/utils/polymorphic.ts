import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

export type PolymorphicProps<TAs extends ElementType, TProps = object> = {
  /** Нативный HTML-тег или React-компонент. По умолчанию 'div' */
  as?: TAs;
  children?: ReactNode;
} & TProps &
  Omit<ComponentPropsWithoutRef<TAs>, 'as' | 'children' | keyof TProps>;
