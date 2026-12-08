import type { CardProps } from './Card.types';
import { colors, spacing, motion } from '../../tokens';

export const Card = ({
    children,
    selected = false,
    disabled = false,
    onClick,
    style,
    ...props
}: CardProps) => {
    const isInteractive = Boolean(onClick) && !disabled;

    return (
        <div
            onClick={isInteractive ? onClick : undefined}
            style={{
                backgroundColor: colors.cardSurface,
                border: `1px solid ${colors.borderSubtle}`,
                borderRadius: '16px',
                padding: spacing.lg,
                cursor: isInteractive ? 'pointer' : (disabled ? 'not-allowed' : 'default'),
                transition: `all ${motion.hover}`,
                opacity: disabled ? 0.6 : 1,
                boxShadow: selected ? `0 0 0 2px ${colors.primary}` : 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: spacing.md,
                ...style,
            }}
            {...props}
        >
            {children}
        </div>
    );
};