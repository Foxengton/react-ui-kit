'use client';

import { ReactNode, useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

export type NoSSRProps = {
  children: ReactNode;
  /** Заглушка на время серверного рендера (например, Skeleton того же размера), чтобы не прыгала вёрстка */
  fallback?: ReactNode;
};

export const NoSSR = ({ children, fallback = null }: NoSSRProps) => {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  return isClient ? <>{children}</> : <>{fallback}</>;
};

NoSSR.displayName = 'NoSSR';
