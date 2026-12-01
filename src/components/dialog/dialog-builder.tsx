import { ReactNode } from 'react';

import { Dialog, DialogActions, DialogContent, DialogHeader, DialogProps } from './dialog';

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

DialogBuilder.displayName = 'DialogBuilder';
