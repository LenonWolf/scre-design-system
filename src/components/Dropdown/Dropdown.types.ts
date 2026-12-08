import type { ButtonHTMLAttributes } from 'react';

export interface DropdownOption {
    label: string;
    value: string;
}

export interface DropdownProps
    extends Omit<
        ButtonHTMLAttributes<HTMLButtonElement>,
        'disabled' | 'onChange' | 'value'
    > {
    options: DropdownOption[];
    value?: string;
    onChange: (value: string) => void;
    placeholder?: string;
    disabled?: boolean;
    label?: string;
    error?: string | boolean;
}
