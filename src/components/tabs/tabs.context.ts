'use client';

import { createContext, useContext } from 'react';

import { tabsStyles, TabsVariants } from './tabs.variants';

type TabsContextValue = {
  activeTab: string;
  setActiveTab: (value: string) => void;
  styles: ReturnType<typeof tabsStyles>;
  orientation?: TabsVariants['orientation'];
};

export const TabsContext = createContext<TabsContextValue | null>(null);

export function useTabsContext() {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('Tabs components must be used within a <Tabs> provider');
  }
  return context;
}
