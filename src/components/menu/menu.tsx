'use client';

import {
  Menu as HeadlessMenu,
  MenuButton as HeadlessMenuButton,
  type MenuButtonProps as HeadlessMenuButtonProps,
  MenuHeading as HeadlessMenuHeading,
  MenuItem as HeadlessMenuItem,
  MenuItems as HeadlessMenuItems,
  MenuSection as HeadlessMenuSection,
} from '@headlessui/react';
import Link from 'next/link';
import React, { ComponentProps, createContext, ElementType, ReactNode, useContext, useMemo } from 'react';

import { Divider } from '../divider';
import { Icon, type IconName } from '../icon';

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

export type MenuProps = {
  children: React.ReactNode;
  dense?: MenuVariants['dense'];
};

export function Menu({ children, dense = true }: MenuProps) {
  const styles = useMemo(() => menuStyles({ dense }), [dense]);
  const contextValue = useMemo(() => ({ styles, dense }), [styles, dense]);

  return (
    <MenuContext.Provider value={contextValue}>
      <HeadlessMenu>{children}</HeadlessMenu>
    </MenuContext.Provider>
  );
}

// ===== TRIGGER ===== //
export type MenuTriggerProps<TTag extends ElementType = 'button'> = HeadlessMenuButtonProps<TTag>;
export const MenuTrigger = HeadlessMenuButton;

// ===== LIST (DROPDOWN PANEL) ===== //
export type MenuListProps = {
  anchor?: ComponentProps<typeof HeadlessMenuItems>['anchor'];
  className?: string;
  children: React.ReactNode;
};

export function MenuList({ anchor = 'bottom end', className, children }: MenuListProps) {
  const { styles } = useMenuContext();

  return (
    <HeadlessMenuItems transition anchor={anchor} className={styles.items({ className })}>
      {children}
    </HeadlessMenuItems>
  );
}

// ===== ITEM ===== //
export type MenuItemProps = {
  icon?: IconName | React.ReactNode;
  shortcut?: string;
  intent?: MenuVariants['intent'];
  disabled?: boolean;
  onClick?: () => void;
  href?: string;
  className?: string;
  children: React.ReactNode;
};

export function MenuItem({ icon, shortcut, intent = 'default', disabled = false, onClick, href, className, children }: MenuItemProps) {
  const { dense } = useMenuContext();
  const itemStyles = menuStyles({ intent, dense });

  const resolvedIcon = typeof icon === 'string' ? <Icon icon={icon as IconName} size="sm" /> : icon;

  const content = (
    <>
      {resolvedIcon && <span className={itemStyles.itemIcon()}>{resolvedIcon}</span>}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {shortcut && <span className={itemStyles.itemShortcut()}>{shortcut}</span>}
    </>
  );

  return (
    <HeadlessMenuItem disabled={disabled}>
      {href ? (
        <Link href={href} onClick={onClick} className={itemStyles.item({ className })}>
          {content}
        </Link>
      ) : (
        <button type="button" onClick={onClick} className={itemStyles.item({ className })}>
          {content}
        </button>
      )}
    </HeadlessMenuItem>
  );
}

// ===== SEPARATOR & HEADING & SECTION ===== //
export function MenuDivider({ className, children }: { className?: string; children?: ReactNode }) {
  return <Divider className={className}>{children}</Divider>;
}

export function MenuLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  const { styles } = useMenuContext();
  return <HeadlessMenuHeading className={styles.label({ className })}>{children}</HeadlessMenuHeading>;
}

export const MenuSection = HeadlessMenuSection;
