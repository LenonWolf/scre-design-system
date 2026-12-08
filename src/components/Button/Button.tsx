import { forwardRef, useState } from 'react';
import type { ButtonProps } from './Button.types';
import { colors, typography, spacing, radii, motion } from '../../tokens';

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    function Button(
        {
            children,
            variant = 'primary',
            disabled = false,
            loading = false,
            success = false,
            onClick,
            onFocus,
            onBlur,
            onMouseEnter,
            onMouseLeave,
            onMouseDown,
            onMouseUp,
            className,
            style,
            'aria-busy': ariaBusy,
            ...props
        },
        ref,
    ) {
        const [isHovered, setIsHovered] = useState(false);
        const [isPressed, setIsPressed] = useState(false);
        const [isFocused, setIsFocused] = useState(false);
        const isInteractive = !disabled && !loading && !success;

        const backgroundColor =
            variant === 'secondary'
                ? isHovered && isInteractive
                    ? colors.surfaceHover
                    : 'transparent'
                : disabled
                    ? colors.disabled
                    : success
                        ? colors.success
                        : isHovered || isPressed
                            ? colors.primaryHover
                            : colors.primary;
        const textColor =
            variant === 'primary'
                ? success
                    ? colors.forest
                    : colors.primaryText
                : disabled
                    ? colors.disabled
                    : colors.text;
        const borderColor =
            variant === 'secondary'
                ? isFocused
                    ? colors.primaryHover
                    : disabled
                        ? colors.disabled
                        : colors.border
                : isFocused
                    ? colors.primaryHover
                    : 'transparent';

        return (
            <button
                {...props}
                ref={ref}
                className={className}
                onClick={(event) => {
                    if (isInteractive) onClick?.(event);
                }}
                onMouseEnter={(event) => {
                    if (isInteractive) setIsHovered(true);
                    onMouseEnter?.(event);
                }}
                onMouseLeave={(event) => {
                    setIsHovered(false);
                    setIsPressed(false);
                    onMouseLeave?.(event);
                }}
                onMouseDown={(event) => {
                    if (isInteractive) setIsPressed(true);
                    onMouseDown?.(event);
                }}
                onMouseUp={(event) => {
                    setIsPressed(false);
                    onMouseUp?.(event);
                }}
                onFocus={(event) => {
                    setIsFocused(true);
                    onFocus?.(event);
                }}
                onBlur={(event) => {
                    setIsFocused(false);
                    setIsPressed(false);
                    onBlur?.(event);
                }}
                disabled={!isInteractive}
                aria-busy={ariaBusy ?? loading}
                style={{
                    backgroundColor,
                    color: textColor,
                    border: `1px solid ${borderColor}`,
                    borderRadius: radii.md,
                    minHeight: '44px',
                    padding: `${spacing.md} ${spacing.xl}`,
                    fontFamily: typography.fontFamily,
                    fontSize: typography.sizes.accion,
                    fontWeight: typography.weights.bold,
                    cursor: isInteractive ? 'pointer' : 'not-allowed',
                    transition: `all ${motion.hover}`,
                    opacity: loading ? 0.7 : disabled ? 0.6 : 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: spacing.sm,
                    outline: 'none',
                    transform: isPressed && isInteractive ? 'scale(0.98)' : 'scale(1)',
                    ...style,
                }}
            >
                {loading && <span aria-hidden="true">⏳</span>}
                {success && <span aria-hidden="true">✓</span>}
                {children}
            </button>
        );
    },
);

Button.displayName = 'Button';
