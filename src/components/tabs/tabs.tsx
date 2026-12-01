'use client';

import { ElementType, useState } from 'react';

import { PolymorphicProps } from '../../utils/polymorphic';
import { Button, ButtonGroup, ButtonVariants } from '../button';
import { Flex } from '../flex/flex';

import { TabsContext, useTabsContext } from './tabs.context';
import { tabsStyles, TabsVariants } from './tabs.variants';

export type TabsProps = {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
} & TabsVariants;

export function Tabs({ defaultValue = '', value, onValueChange, orientation = 'horizontal', fullWidth, children, className }: TabsProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const activeTab = value !== undefined ? value : internalValue;

  const handleTabChange = (newValue: string) => {
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onValueChange?.(newValue);
  };

  // Передаём orientation в styles!
  const styles = tabsStyles({ orientation, fullWidth });

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab: handleTabChange, styles, orientation }}>
      <Flex direction={orientation === 'vertical' ? 'row' : 'col'} fullWidth={fullWidth} className={styles.root({ className })}>
        {children}
      </Flex>
    </TabsContext.Provider>
  );
}

export type TabsListProps = React.ComponentProps<'div'> & {
  size?: ButtonVariants['size'];
  attached?: boolean;
};

export function TabsList({ children, className, size = 'md', attached = false, ...props }: TabsListProps) {
  const { styles, orientation } = useTabsContext();

  return (
    <ButtonGroup
      orientation={orientation}
      attached={attached}
      wrap={orientation === 'horizontal'}
      size={size}
      className={styles.list({ className })}
      role="tablist"
      {...props}
    >
      {children}
    </ButtonGroup>
  );
}

export type TabsTriggerProps = {
  value: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value'>;

export function TabsTrigger({ value, icon, badge, children, className, disabled, onClick, ...props }: TabsTriggerProps) {
  const { activeTab, setActiveTab, styles } = useTabsContext();
  const isActive = activeTab === value;

  return (
    <Button
      as="button"
      type="button"
      role="tab"
      variant={isActive ? 'primary' : 'secondary'}
      startIcon={icon}
      endIcon={badge}
      aria-selected={isActive}
      data-active={isActive}
      disabled={disabled}
      className={styles.trigger({ className })}
      onClick={e => {
        setActiveTab(value);
        onClick?.(e);
      }}
      {...props}
    >
      {children}
    </Button>
  );
}

export type TabsContentProps<TAs extends ElementType = 'div'> = PolymorphicProps<
  TAs,
  {
    value: string;
  }
>;

export function TabsContent<TAs extends ElementType = 'div'>({ as, value, children, className, ...props }: TabsContentProps<TAs>) {
  const Component = as || 'div';
  const { activeTab, styles } = useTabsContext();

  if (activeTab !== value) return null;

  return (
    <Component role="tabpanel" className={styles.content({ className })} {...props}>
      {children}
    </Component>
  );
}
