import Link from 'next/link';
import { ComponentPropsWithoutRef, ElementType } from 'react';

export type AllowedComponents = ElementType | typeof Link;

export type PropsOf<T> = T extends ElementType
  ? ComponentPropsWithoutRef<T>
  : T extends React.ComponentType<infer P>
    ? P
    : never;
