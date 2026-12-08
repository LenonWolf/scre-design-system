import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import type { DropdownProps } from './Dropdown.types';
import { colors, typography, spacing, radii, motion } from '../../tokens';

export const Dropdown = ({
    options,
    value,
    onChange,
    placeholder = 'Selecciona una opción',
    disabled = false,
    label,
    error,
    id,
    onClick,
    onKeyDown,
    className,
    style,
    'aria-label': ariaLabel,
    'aria-invalid': ariaInvalid,
    'aria-describedby': ariaDescribedBy,
    ...buttonProps
}: DropdownProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const generatedId = useId();
    const buttonId = id ?? generatedId;
    const labelId = `${buttonId}-label`;
    const listId = `${buttonId}-listbox`;
    const errorId = `${buttonId}-error`;
    const selectedIndex = options.findIndex((option) => option.value === value);
    const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : undefined;
    const errorText = typeof error === 'string' ? error : undefined;
    const describedBy =
        [ariaDescribedBy, errorText ? errorId : undefined]
            .filter(Boolean)
            .join(' ') || undefined;

    useEffect(() => {
        const handlePointerDown = (event: PointerEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
                setActiveIndex(-1);
            }
        };
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
                setActiveIndex(-1);
            }
        };
        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleEscape);
        };
    }, []);

    const selectOption = (index: number) => {
        const option = options[index];
        if (!option) return;
        onChange(option.value);
        setIsOpen(false);
        setActiveIndex(-1);
    };

    const handleKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            const direction = event.key === 'ArrowDown' ? 1 : -1;
            if (!isOpen) {
                setIsOpen(true);
                setActiveIndex(
                    options.length === 0
                        ? -1
                        : selectedIndex >= 0
                        ? selectedIndex
                        : direction === 1
                            ? 0
                            : options.length - 1,
                );
            } else if (options.length > 0) {
                setActiveIndex((current) => {
                    const start =
                        current >= 0
                            ? current
                            : selectedIndex >= 0
                                ? selectedIndex
                                : direction === 1
                                    ? -1
                                    : 0;
                    return (start + direction + options.length) % options.length;
                });
            }
        } else if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            if (!isOpen) {
                setIsOpen(true);
                setActiveIndex(
                    options.length === 0
                        ? -1
                        : selectedIndex >= 0
                            ? selectedIndex
                            : 0,
                );
            } else {
                selectOption(activeIndex >= 0 ? activeIndex : selectedIndex);
            }
        }
        onKeyDown?.(event);
    };

    return (
        <div
            ref={dropdownRef}
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: spacing.xs,
                position: 'relative',
                fontFamily: typography.fontFamily,
                width: '100%',
                textAlign: 'left',
            }}
        >
            {label && (
                <label
                    id={labelId}
                    htmlFor={buttonId}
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

            <button
                {...buttonProps}
                id={buttonId}
                type="button"
                role="combobox"
                aria-label={ariaLabel}
                aria-labelledby={label ? labelId : undefined}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                aria-controls={isOpen ? listId : undefined}
                aria-activedescendant={
                    isOpen && activeIndex >= 0
                        ? `${listId}-option-${activeIndex}`
                        : undefined
                }
                aria-invalid={ariaInvalid ?? Boolean(error)}
                aria-describedby={describedBy}
                disabled={disabled}
                className={className}
                onClick={(event) => {
                    if (disabled) return;
                    const nextOpen = !isOpen;
                    setIsOpen(nextOpen);
                    setActiveIndex(
                        nextOpen
                            ? selectedIndex >= 0
                                ? selectedIndex
                                : options.length > 0
                                    ? 0
                                    : -1
                            : -1,
                    );
                    onClick?.(event);
                }}
                onKeyDown={handleKeyDown}
                style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: colors.surface,
                    border: `1px solid ${colors.border}`,
                    borderRadius: radii.md,
                    minHeight: '44px',
                    boxSizing: 'border-box',
                    padding: spacing.md,
                    fontSize: typography.sizes.texto,
                    color: selectedOption ? colors.text : colors.textMuted,
                    cursor: disabled ? 'not-allowed' : 'pointer',
                    transition: `box-shadow ${motion.focus}`,
                    opacity: disabled ? 0.6 : 1,
                    textAlign: 'left',
                    outline: 'none',
                    boxShadow: isOpen ? `0 0 0 2px ${colors.primaryHover}` : 'none',
                    ...style,
                }}
            >
                {selectedOption ? selectedOption.label : placeholder}
                <svg
                    aria-hidden="true"
                    width="12"
                    height="8"
                    viewBox="0 0 12 8"
                    fill="none"
                    style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: `transform ${motion.hover}`,
                    }}
                >
                    <path
                        d="M1 1.5L6 6.5L11 1.5"
                        stroke={disabled ? colors.disabled : colors.text}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </button>

            {isOpen && (
                <ul
                    id={listId}
                    role="listbox"
                    aria-labelledby={label ? labelId : undefined}
                    style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        right: 0,
                        marginTop: spacing.xs,
                        backgroundColor: colors.surface,
                        border: `1px solid ${colors.border}`,
                        borderRadius: radii.md,
                        padding: `${spacing.xs} 0`,
                        listStyle: 'none',
                        maxHeight: '200px',
                        overflowY: 'auto',
                        zIndex: 10,
                    }}
                >
                    {options.map((option, index) => (
                        <li
                            id={`${listId}-option-${index}`}
                            key={option.value}
                            role="option"
                            aria-selected={option.value === value}
                            onClick={() => selectOption(index)}
                            onMouseEnter={() => setActiveIndex(index)}
                            style={{
                                padding: `${spacing.sm} ${spacing.md}`,
                                cursor: 'pointer',
                                fontSize: typography.sizes.texto,
                                color: colors.text,
                                backgroundColor:
                                    activeIndex === index
                                        ? colors.surfaceHover
                                        : colors.surface,
                                fontWeight:
                                    option.value === value
                                        ? typography.weights.bold
                                        : typography.weights.regular,
                                transition: `background-color ${motion.hover}`,
                            }}
                        >
                            {option.label}
                        </li>
                    ))}
                </ul>
            )}

            {errorText && (
                <span
                    id={errorId}
                    style={{
                        fontSize: typography.sizes.apoyo,
                        color: colors.errorText,
                        textAlign: 'left',
                    }}
                >
                    {errorText}
                </span>
            )}
        </div>
    );
};
