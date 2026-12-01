'use client';

import { createContext, useContext } from 'react';

import { sidebarStyles } from './sidebar.variants';

export type SidebarContextValue = {
  collapsed: boolean;
  styles: ReturnType<typeof sidebarStyles>;
};

export const SidebarContext = createContext<SidebarContextValue | null>(null);

export function useSidebarContext() {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error('Sidebar compound components must be used within a <Sidebar> provider');
  }
  return context;
}
