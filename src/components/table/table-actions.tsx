'use client';

import { ReactNode } from 'react';

import { IconButton } from '../icon-button';
import { Menu, MenuItem, type MenuItemProps, MenuList, MenuTrigger } from '../menu';

export interface TableActionsProps {
  /** Кастомный триггер, по умолчанию рендерится компактная кнопка с EllipsisHorizontalIcon */
  trigger?: ReactNode;
  children: ReactNode;
  className?: string;
}

export const TableActions = ({ trigger, children, className }: TableActionsProps) => {
  return (
    <Menu dense>
      {trigger ? (
        <MenuTrigger className={className}>{trigger}</MenuTrigger>
      ) : (
        <MenuTrigger
          as={IconButton}
          icon="EllipsisHorizontalIcon"
          variant="secondary"
          size="sm"
          aria-label="Действия со строкой"
          className={className}
        />
      )}

      <MenuList anchor="bottom end">{children}</MenuList>
    </Menu>
  );
};

export type TableActionItemProps = Omit<MenuItemProps, 'intent'> & {
  intent?: 'default' | 'danger';
};

export const TableActionItem = ({ intent = 'default', ...props }: TableActionItemProps) => {
  return <MenuItem intent={intent} {...props} />;
};

TableActions.displayName = 'TableActions';
TableActionItem.displayName = 'TableActionItem';
