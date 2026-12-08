import { forwardRef, useId, useState } from 'react';
import type { SwitchProps } from './Switch.types';
import { colors, typography, spacing, radii, motion } from '../../tokens';

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
    function Switch(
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
        const trackColor = disabled
            ? colors.disabled
            : checked
                ? colors.primary
                : colors.border;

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
                        type="checkbox"
                        role="switch"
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
                            width: '48px',
                            height: '24px',
                            backgroundColor: trackColor,
                            borderRadius: radii.xl,
                            position: 'relative',
                            transition: `all ${motion.hover}`,
                            border: `3px solid ${
                                isFocused ? colors.primaryHover : 'transparent'
                            }`,
                            boxSizing: 'content-box',
                        }}
                    >
                        <span
                            style={{
                                width: '18px',
                                height: '18px',
                                backgroundColor: colors.primaryText,
                                borderRadius: '50%',
                                position: 'absolute',
                                top: '3px',
                                left: checked ? '27px' : '3px',
                                transition: `all ${motion.hover}`,
                            }}
                        />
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

Switch.displayName = 'Switch';
