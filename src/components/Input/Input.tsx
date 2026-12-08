import { forwardRef, useId, useState } from 'react';
import type { InputProps } from './Input.types';
import { colors, typography, spacing, radii, motion } from '../../tokens';

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
    {
        label,
        error,
        icon,
        fullWidth = true,
        disabled = false,
        value,
        id,
        onFocus,
        onBlur,
        className,
        style,
        'aria-invalid': ariaInvalid,
        'aria-describedby': ariaDescribedBy,
        ...props
    },
    ref,
) {
    const [isFocused, setIsFocused] = useState(false);
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;
    const errorText = typeof error === 'string' ? error : undefined;
    const describedBy =
        [ariaDescribedBy, errorText ? errorId : undefined]
            .filter(Boolean)
            .join(' ') || undefined;
    const hasError = Boolean(error);

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: spacing.xs,
                width: fullWidth ? '100%' : 'auto',
                fontFamily: typography.fontFamily,
            }}
        >
            {label && (
                <label
                    htmlFor={inputId}
                    style={{
                        fontSize: typography.sizes.apoyo,
                        fontWeight: typography.weights.bold,
                        color: disabled ? colors.disabled : colors.text,
                        textAlign: 'left',
                    }}
                >
                    {label}
                </label>
            )}

            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                {icon && (
                    <span
                        aria-hidden="true"
                        style={{
                            position: 'absolute',
                            left: spacing.md,
                            color: colors.text,
                        }}
                    >
                        {icon}
                    </span>
                )}

                <input
                    {...props}
                    ref={ref}
                    id={inputId}
                    className={className}
                    value={value}
                    disabled={disabled}
                    aria-invalid={ariaInvalid ?? hasError}
                    aria-describedby={describedBy}
                    onFocus={(event) => {
                        setIsFocused(true);
                        onFocus?.(event);
                    }}
                    onBlur={(event) => {
                        setIsFocused(false);
                        onBlur?.(event);
                    }}
                    style={{
                        width: '100%',
                        minHeight: '44px',
                        boxSizing: 'border-box',
                        backgroundColor: colors.surface,
                        color: colors.text,
                        border: `1px solid ${colors.border}`,
                        borderRadius: radii.md,
                        padding: spacing.md,
                        paddingLeft: icon ? spacing.xl : spacing.md,
                        fontSize: typography.sizes.texto,
                        outline: 'none',
                        boxShadow: isFocused
                            ? `0 0 0 2px ${hasError ? colors.errorBorder : colors.primaryHover}`
                            : 'none',
                        transition: `box-shadow ${motion.focus}`,
                        cursor: disabled ? 'not-allowed' : 'text',
                        opacity: disabled ? 0.6 : 1,
                        ...style,
                    }}
                />

                {hasError && (
                    <span
                        aria-hidden="true"
                        style={{
                            position: 'absolute',
                            right: spacing.md,
                            color: colors.error,
                            fontWeight: 'bold',
                        }}
                    >
                        !
                    </span>
                )}
            </div>

            {errorText && (
                <span
                    id={errorId}
                    style={{
                        fontSize: typography.sizes.apoyo,
                        color: colors.errorText,
                        fontWeight: typography.weights.regular,
                        textAlign: 'left',
                    }}
                >
                    {errorText}
                </span>
            )}
        </div>
    );
});

Input.displayName = 'Input';
