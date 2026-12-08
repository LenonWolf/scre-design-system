import { useEffect, useId, useRef } from 'react';
import type { ModalProps } from './Modal.types';
import { colors, typography, spacing, radii, elevation } from '../../tokens';
import { Button } from '../Button';

const FOCUSABLE_SELECTOR = [
    'a[href]:not([tabindex="-1"])',
    'area[href]:not([tabindex="-1"])',
    'button:not(:disabled):not([tabindex="-1"])',
    'input:not(:disabled):not([type="hidden"]):not([tabindex="-1"])',
    'select:not(:disabled):not([tabindex="-1"])',
    'textarea:not(:disabled):not([tabindex="-1"])',
    '[contenteditable="true"]:not([tabindex="-1"])',
    '[tabindex]:not([tabindex="-1"])',
].join(',');

function getFocusableElements(container: HTMLElement): HTMLElement[] {
    return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter((element) => {
        if (element.closest('[hidden], [inert], [aria-hidden="true"]')) return false;

        const computedStyle = window.getComputedStyle(element);
        return (
            computedStyle.display !== 'none' &&
            computedStyle.visibility !== 'hidden' &&
            element.getClientRects().length > 0
        );
    });
}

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
    const modalRef = useRef<HTMLDivElement>(null);
    const previouslyFocusedRef = useRef<HTMLElement | null>(null);
    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        if (!isOpen) return;

        const modal = modalRef.current;
        if (!modal) return;

        const activeElement = document.activeElement;
        previouslyFocusedRef.current =
            activeElement instanceof HTMLElement ? activeElement : null;

        const focusableElements = getFocusableElements(modal);
        (focusableElements[0] ?? modal).focus();

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                onCloseRef.current();
                return;
            }

            if (event.key !== 'Tab') return;

            const currentFocusableElements = getFocusableElements(modal);
            if (currentFocusableElements.length === 0) {
                event.preventDefault();
                modal.focus();
                return;
            }

            const first = currentFocusableElements[0];
            const last = currentFocusableElements[currentFocusableElements.length - 1];
            const current = document.activeElement;
            const currentIsFocusable =
                current instanceof HTMLElement && currentFocusableElements.includes(current);

            if (event.shiftKey && (current === first || !currentIsFocusable)) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && (current === last || !currentIsFocusable)) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener('keydown', handleKeyDown, true);
        return () => {
            document.removeEventListener('keydown', handleKeyDown, true);
            const previouslyFocused = previouslyFocusedRef.current;
            previouslyFocusedRef.current = null;
            if (previouslyFocused?.isConnected) previouslyFocused.focus();
        };
    }, [isOpen]);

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
                ref={modalRef}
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
