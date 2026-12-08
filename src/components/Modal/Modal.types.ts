import type { HTMLAttributes, ReactNode } from 'react';

export interface ModalProps extends HTMLAttributes<HTMLDivElement> {
    isOpen: boolean;
    isConfirmed?: boolean;
    onClose: () => void;
    onConfirm?: () => void;
    title?: string;
    children?: ReactNode;
    confirmText?: string;
    cancelText?: string;
}