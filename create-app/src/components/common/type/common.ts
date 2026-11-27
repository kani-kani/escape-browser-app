import { type ReactNode } from 'react';

export interface DialogAction {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
}

export interface ModalDialogProps {
  isOpen: boolean;
  title: string;
  children: ReactNode;
  actions: DialogAction[];
  onClose?: () => void;
}