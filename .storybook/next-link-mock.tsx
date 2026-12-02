import React from 'react';

type MockLinkProps = Omit<React.ComponentProps<'a'>, 'href'> & {
  href?: string | { pathname?: string };
  prefetch?: boolean;
  replace?: boolean;
  scroll?: boolean;
  shallow?: boolean;
};

export default function Link({ href, children, prefetch, replace, scroll, shallow, ...props }: MockLinkProps) {
  const resolvedHref = typeof href === 'string' ? href : href?.pathname || '#';

  return (
    <a href={resolvedHref} {...props}>
      {children}
    </a>
  );
}
