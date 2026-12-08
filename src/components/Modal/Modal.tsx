import { useEffect, useId } from 'react';
import type { ModalProps } from './Modal.types';
import { colors, typography, spacing, radii, elevation } from '../../tokens';
import { Button } from '../Button';

export const Modal = ({
    isOpen,
    isConfirmed = false,
    onClose,
    onConfirm,
    title,
    children,
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
    className,
    style,
    id,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    ...props
}: ModalProps) => {
    const generatedId = useId();
    const titleId = `${generatedId}-title`;

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                onClose();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: 'rgba(17, 51, 35, 0.4)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 1000,
                padding: spacing.md,
                boxSizing: 'border-box',
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div
                {...props}
                id={id}
                className={className}
                role="dialog"
                aria-modal={true}
                aria-label={ariaLabel ?? (!title ? 'Diálogo' : undefined)}
                aria-labelledby={ariaLabelledBy ?? (title ? titleId : undefined)}
                tabIndex={-1}
                style={{
                    backgroundColor: colors.surface,
                    border: `1px solid ${colors.border}`,
                    borderRadius: radii.lg,
                    padding: spacing.xl,
                    width: '100%',
                    maxWidth: '480px',
                    boxShadow: elevation.modal,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: spacing.lg,
                    fontFamily: typography.fontFamily,
                    cursor: 'default',
                    ...style,
                }}
                onClick={(event) => {
                    event.stopPropagation();
                    props.onClick?.(event);
                }}
            >
                {title && (
                    <h2
                        id={titleId}
                        style={{
                            margin: 0,
                            fontSize: typography.sizes.subtitulo,
                            color: colors.text,
                        }}
                    >
                        {title}
                    </h2>
                )}

                <div style={{ fontSize: typography.sizes.texto, color: colors.text }}>
                    {isConfirmed ? (
                        <div
                            role="status"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: spacing.md,
                                color: colors.success,
                            }}
                        >
                            <span
                                aria-hidden="true"
                                style={{
                                    fontSize: typography.sizes.titulo,
                                    fontWeight: typography.weights.bold,
                                }}
                            >
                                ✓
                            </span>
                            <span>Acción confirmada correctamente.</span>
                        </div>
                    ) : (
                        children
                    )}
                </div>

                {!isConfirmed && (
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            gap: spacing.md,
                            marginTop: spacing.md,
                        }}
                    >
                        <Button variant="secondary" onClick={onClose}>
                            {cancelText}
                        </Button>
                        <Button variant="primary" onClick={onConfirm} disabled={!onConfirm}>
                            {confirmText}
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};
