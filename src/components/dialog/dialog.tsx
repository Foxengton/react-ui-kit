'use client';

import { Dialog as HeadlessDialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { ComponentPropsWithoutRef, createContext, ReactNode, useContext } from 'react';

import { IconButton } from '../icon-button';
import { Text } from '../text';

import { dialogStyles, type DialogVariants } from './dialog.variants';

type DialogContextValue = {
  onClose: () => void;
};

const DialogContext = createContext<DialogContextValue | null>(null);

export interface DialogProps extends Omit<ComponentPropsWithoutRef<typeof HeadlessDialog>, 'open' | 'onClose'>, DialogVariants {
  isOpen?: boolean;
  onClose: () => void;
  children: ReactNode;
  closeOnBackdrop?: boolean;
  wrapperClassName?: string;
  backdropClassName?: string;
}

export const Dialog = ({
  isOpen = false,
  onClose,
  size,
  closeOnBackdrop = true,
  children,
  className,
  wrapperClassName,
  backdropClassName,
  ...props
}: DialogProps) => {
  const styles = dialogStyles({ size });

  return (
    <DialogContext.Provider value={{ onClose }}>
      <HeadlessDialog open={isOpen} onClose={closeOnBackdrop ? onClose : () => {}} className="relative z-50" {...props}>
        <DialogBackdrop transition className={styles.backdrop({ className: backdropClassName })} />

        <div className={styles.wrapper({ className: wrapperClassName })}>
          <DialogPanel transition className={styles.panel({ className })}>
            {children}
          </DialogPanel>
        </div>
      </HeadlessDialog>
    </DialogContext.Provider>
  );
};

export interface DialogHeaderProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode;
  onClose?: () => void;
  hideCloseButton?: boolean;
}

export const DialogHeader = ({ children, onClose: localOnClose, hideCloseButton = false, className, ...props }: DialogHeaderProps) => {
  const ctx = useContext(DialogContext);
  const handleClose = localOnClose ?? ctx?.onClose;
  const styles = dialogStyles();

  return (
    <div className={styles.header({ className })} {...props}>
      <Text as={DialogTitle} variant="h4" className={styles.title()}>
        {children}
      </Text>
      {!hideCloseButton && handleClose && <IconButton icon="XMarkIcon" variant="ghost" size="sm" onClick={handleClose} aria-label="Закрыть окно" />}
    </div>
  );
};

export const DialogContent = ({ className, children, ...props }: ComponentPropsWithoutRef<'div'>) => {
  const styles = dialogStyles();
  return (
    <div className={styles.content({ className })} {...props}>
      {children}
    </div>
  );
};

export const DialogActions = ({ className, children, ...props }: ComponentPropsWithoutRef<'div'>) => {
  const styles = dialogStyles();
  return (
    <div className={styles.actions({ className })} {...props}>
      {children}
    </div>
  );
};

export type DialogBuilderProps = DialogProps & {
  header?: ReactNode;
  actions?: ReactNode;
  hideCloseButton?: boolean;
};

export const DialogBuilder = ({ isOpen, onClose, header, children, actions, hideCloseButton, ...props }: DialogBuilderProps) => {
  return (
    <Dialog isOpen={isOpen} onClose={onClose} {...props}>
      {header && <DialogHeader hideCloseButton={hideCloseButton}>{header}</DialogHeader>}
      <DialogContent>{children}</DialogContent>
      {actions && <DialogActions>{actions}</DialogActions>}
    </Dialog>
  );
};

Dialog.displayName = 'Dialog';
DialogHeader.displayName = 'DialogHeader';
DialogContent.displayName = 'DialogContent';
DialogActions.displayName = 'DialogActions';
DialogBuilder.displayName = 'DialogBuilder';
