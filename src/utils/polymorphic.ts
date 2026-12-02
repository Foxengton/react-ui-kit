import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

import type { DistributiveOmit } from './distributive-omit';

export type PolymorphicProps<TAs extends ElementType, TProps = object> = {
  /** Нативный HTML-тег или React-компонент. По умолчанию 'div' */
  as?: TAs;
  children?: ReactNode;
} & TProps &
  DistributiveOmit<ComponentPropsWithoutRef<TAs>, 'as' | 'children' | keyof TProps>;
