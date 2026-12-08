import type { AlertProps } from './Alert.types';
import { colors, typography, spacing, radii } from '../../tokens';

export const Alert = ({
    variant,
    title,
    children,
    style,
    ...props
}: AlertProps) => {
    const theme = {
        error: {
            background: colors.errorSurface,
            border: colors.errorBorder,
            text: colors.errorText,
            icon: '!',
        },
        success: {
            background: colors.success,
            border: colors.borderSubtle,
            text: colors.text,
            icon: '✓',
        },
        info: {
            background: colors.info,
            border: colors.borderSubtle,
            text: colors.text,
            icon: 'i',
        },
    }[variant];

    return (
        <div
            {...props}
            role={variant === 'error' ? 'alert' : 'status'}
            style={{
                backgroundColor: theme.background,
                border: `1px solid ${theme.border}`,
                borderRadius: radii.md,
                padding: spacing.md,
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'flex-start',
                justifyContent: 'flex-start',
                gap: '12px',
                fontFamily: typography.fontFamily,
                color: theme.text,
                textAlign: 'left',
                ...style,
            }}
        >
            <span
                aria-hidden="true"
                style={{
                    flex: '0 0 20px',
                    fontWeight: typography.weights.bold,
                    fontSize: typography.sizes.subtitulo,
                    lineHeight: 1,
                    textAlign: 'left',
                }}
            >
                {theme.icon}
            </span>

            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: spacing.xs,
                    paddingTop: '4px',
                    minWidth: 0,
                    textAlign: 'left',
                }}
            >
                {title && (
                    <strong
                        style={{
                            fontSize: typography.sizes.texto,
                            fontWeight: typography.weights.bold,
                        }}
                    >
                        {title}
                    </strong>
                )}
                <span
                    style={{
                        fontSize: typography.sizes.apoyo,
                        fontWeight: typography.weights.regular,
                    }}
                >
                    {children}
                </span>
            </div>
        </div>
    );
};
