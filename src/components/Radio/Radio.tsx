import { forwardRef, useId, useState } from 'react';
import type { RadioProps } from './Radio.types';
import { colors, typography, spacing, motion } from '../../tokens';

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
    function Radio(
        {
            checked = false,
            disabled = false,
            label,
            error,
            onChange,
            onFocus,
            onBlur,
            id,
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

        return (
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: spacing.xs,
                    fontFamily: typography.fontFamily,
                }}
            >
                <label
                    htmlFor={inputId}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: spacing.sm,
                        cursor: disabled ? 'not-allowed' : 'pointer',
                        opacity: disabled ? 0.6 : 1,
                    }}
                >
                    <input
                        {...props}
                        ref={ref}
                        id={inputId}
                        className={className}
                        type="radio"
                        checked={checked}
                        disabled={disabled}
                        aria-invalid={ariaInvalid ?? Boolean(error)}
                        aria-describedby={describedBy}
                        onChange={onChange}
                        onFocus={(event) => {
                            setIsFocused(true);
                            onFocus?.(event);
                        }}
                        onBlur={(event) => {
                            setIsFocused(false);
                            onBlur?.(event);
                        }}
                        style={{
                            opacity: 0,
                            width: '1px',
                            height: '1px',
                            position: 'absolute',
                            ...style,
                        }}
                    />

                    <span
                        aria-hidden="true"
                        style={{
                            width: '20px',
                            height: '20px',
                            flex: '0 0 20px',
                            backgroundColor: colors.surface,
                            border: `1px solid ${
                                isFocused ? colors.primaryHover : colors.border
                            }`,
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: `all ${motion.hover}`,
                            boxSizing: 'border-box',
                            boxShadow: isFocused
                                ? `0 0 0 2px ${colors.primaryHover}`
                                : 'none',
                        }}
                    >
                        {checked && (
                            <span
                                style={{
                                    width: '10px',
                                    height: '10px',
                                    backgroundColor: colors.primary,
                                    borderRadius: '50%',
                                }}
                            />
                        )}
                    </span>

                    {label && (
                        <span
                            style={{
                                fontSize: typography.sizes.texto,
                                color: colors.text,
                                textAlign: 'left',
                            }}
                        >
                            {label}
                        </span>
                    )}
                </label>

                {errorText && (
                    <span
                        id={errorId}
                        style={{
                            fontSize: typography.sizes.apoyo,
                            color: colors.errorText,
                        }}
                    >
                        {errorText}
                    </span>
                )}
            </div>
        );
    },
);

Radio.displayName = 'Radio';
