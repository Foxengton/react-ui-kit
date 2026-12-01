'use client';

import { createContext, useContext } from 'react';

import { drawerStyles } from './drawer.variants';

export type DrawerContextValue = {
  onClose: () => void;
  styles: ReturnType<typeof drawerStyles>;
};

export const DrawerContext = createContext<DrawerContextValue | null>(null);

export function useDrawerContext() {
  const context = useContext(DrawerContext);
  if (!context) {
    throw new Error('Drawer compound components must be used within a <Drawer> provider');
  }
  return context;
}
