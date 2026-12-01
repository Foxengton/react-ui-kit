import { Fragment, ReactNode } from 'react';

export type JoinerProps = {
  items: ReactNode[];
  separator?: ReactNode;
};

export const Joiner = ({ items, separator = ' • ' }: JoinerProps) => {
  const validItems = items.filter(item => item !== null && item !== undefined && typeof item !== 'boolean');

  if (validItems.length === 0) return null;

  return validItems.map((item, index) => (
    <Fragment key={index}>
      {index > 0 && separator}
      {item}
    </Fragment>
  ));
};

Joiner.displayName = 'Joiner';
