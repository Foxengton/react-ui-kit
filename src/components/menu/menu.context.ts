'use client';

import { createContext, useContext } from 'react';

import { menuStyles, type MenuVariants } from './menu.variants';

export type MenuContextValue = {
  styles: ReturnType<typeof menuStyles>;
  dense?: MenuVariants['dense'];
};

export const MenuContext = createContext<MenuContextValue | null>(null);

export function useMenuContext() {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error('Menu compound components must be used within a <Menu> provider');
  }
  return context;
}
