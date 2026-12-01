'use client';

import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import React, { useMemo } from 'react';

import { Flex } from '../flex';
import { IconButton } from '../icon-button';
import { Text } from '../text';

import { DrawerContext, useDrawerContext } from './drawer.context';
import { drawerStyles, type DrawerVariants } from './drawer.variants';

// ===== ROOT ===== //
export type DrawerProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
} & DrawerVariants;

export function Drawer({ open, onClose, anchor = 'right', size = 'md', children, className }: DrawerProps) {
  const styles = useMemo(() => drawerStyles({ anchor, size }), [anchor, size]);

  const contextValue = useMemo(() => ({ onClose, styles }), [onClose, styles]);

  return (
    <DrawerContext.Provider value={contextValue}>
      <Dialog open={open} onClose={onClose} className="relative z-50">
        <DialogBackdrop transition className={styles.backdrop()} />

        <DialogPanel transition className={styles.panel({ className })}>
          {children}
        </DialogPanel>
      </Dialog>
    </DrawerContext.Provider>
  );
}

// ===== HEADER ===== //
export type DrawerHeaderProps = {
  title?: React.ReactNode;
  hideCloseButton?: boolean;
} & Omit<React.ComponentProps<'div'>, 'title'>;

export function DrawerHeader({ title, hideCloseButton = false, children, className, ...props }: DrawerHeaderProps) {
  const { onClose, styles } = useDrawerContext();

  return (
    <div className={styles.header({ className })} {...props}>
      <Flex align="center" justify="center" className="min-w-0 flex-1">
        {title && (
          <Text as={DialogTitle} variant="h4" truncate>
            {title}
          </Text>
        )}
        {children}
      </Flex>

      {!hideCloseButton && <IconButton icon="XMarkIcon" variant="ghost" size="sm" onClick={onClose} title="Закрыть" aria-label="Закрыть" />}
    </div>
  );
}

// ===== BODY ===== //
export type DrawerBodyProps = React.ComponentProps<'div'>;

export function DrawerBody({ children, className, ...props }: DrawerBodyProps) {
  const { styles } = useDrawerContext();

  return (
    <div className={styles.body({ className })} {...props}>
      {children}
    </div>
  );
}

// ===== FOOTER ===== //
export type DrawerFooterProps = React.ComponentProps<'div'>;

export function DrawerFooter({ children, className, ...props }: DrawerFooterProps) {
  const { styles } = useDrawerContext();

  return (
    <div className={styles.footer({ className })} {...props}>
      {children}
    </div>
  );
}
