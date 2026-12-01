'use client';

import Link, { type LinkProps } from 'next/link';
import React, { createContext, useContext, useMemo } from 'react';

import { Icon, type IconName } from '../icon';

import { sidebarStyles } from './sidebar.variants';

type SidebarContextValue = {
  collapsed: boolean;
  styles: ReturnType<typeof sidebarStyles>;
};

const SidebarContext = createContext<SidebarContextValue>({
  collapsed: false,
  styles: sidebarStyles({ collapsed: false }),
});

export type SidebarProps = {
  collapsed?: boolean;
  children: React.ReactNode;
  className?: string;
} & React.ComponentPropsWithoutRef<'aside'>;

export function Sidebar({ collapsed = false, children, className, ...props }: SidebarProps) {
  const styles = useMemo(() => sidebarStyles({ collapsed }), [collapsed]);
  const contextValue = useMemo(() => ({ collapsed, styles }), [collapsed, styles]);

  return (
    <SidebarContext.Provider value={contextValue}>
      <aside className={styles.base({ className })} {...props}>
        {children}
      </aside>
    </SidebarContext.Provider>
  );
}

export function SidebarHeader({ children, className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  const { styles } = useContext(SidebarContext);
  return (
    <div className={styles.header({ className })} {...props}>
      {children}
    </div>
  );
}

export function SidebarBody({ children, className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  const { styles } = useContext(SidebarContext);
  return (
    <div className={styles.body({ className })} {...props}>
      {children}
    </div>
  );
}

export function SidebarFooter({ children, className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  const { styles } = useContext(SidebarContext);
  return (
    <div className={styles.footer({ className })} {...props}>
      {children}
    </div>
  );
}

export function SidebarGroup({ label, children, className }: { label?: string; children: React.ReactNode; className?: string }) {
  const { styles } = useContext(SidebarContext);
  return (
    <div role="group" className={styles.group({ className })}>
      {label && <div className={styles.groupLabel()}>{label}</div>}
      {children}
    </div>
  );
}

export type SidebarItemProps = {
  icon: IconName;
  active?: boolean;
  children: string;
  className?: string;
} & Omit<LinkProps, 'className'>;

export function SidebarItem({ icon, active = false, children, className, ...props }: SidebarItemProps) {
  const { collapsed, styles } = useContext(SidebarContext);
  const itemStyles = sidebarStyles({ collapsed, active });

  return (
    <Link title={collapsed ? children : undefined} aria-current={active ? 'page' : undefined} className={itemStyles.item({ className })} {...props}>
      <Icon icon={icon} size="sm" className={itemStyles.itemIcon()} />
      {!collapsed && <span className={styles.itemLabel()}>{children}</span>}
    </Link>
  );
}
