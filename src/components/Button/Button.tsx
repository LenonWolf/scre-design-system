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
                {loading && (
                    <svg
                        aria-hidden="true"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        style={{ flexShrink: 0 }}
                    >
                        <circle cx="12" cy="12" r="9" opacity="0.25" />
                        <path d="M21 12a9 9 0 0 0-9-9">
                        <animateTransform
                            attributeName="transform"
                            type="rotate"
                            from="0 12 12"
                            to="360 12 12"
                            dur="0.8s"
                            repeatCount="indefinite"
                        />
                        </path>
                    </svg>
                )}
                {success && !loading && (
                    <svg
                        aria-hidden="true"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ flexShrink: 0 }}
                    >
                        <path d="M20 6 9 17l-5-5" />
                    </svg>
                )}
                {children}
            </button>
        );
    },
);

Button.displayName = 'Button';
