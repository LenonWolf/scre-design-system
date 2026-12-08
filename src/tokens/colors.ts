export const colors = {
    // 1. Paleta Base
    mint: '#A4F4CF',
    sage: '#A9C2B6',
    medium: '#688F7D',
    green: '#315C48',
    forest: '#113323',
    deep: '#113323',
    white: '#FFFFFF',
    black: '#000000',

    // 2. Mapeo Semántico
    primary: '#315C48',          // --forest
    primaryHover: '#113323',     // --deep
    primaryText: '#A4F4CF',      // --mint (texto sobre botón primario)
    secondary: '#688F7D',        // --green

    background: '#cfded7',       // --sage
    surface: '#A9C2B6',          // fondo de inputs y campos
    surfaceHover: '#A4F4CF',     // hover de botones secundarios y opciones
    cardSurface: 'rgba(164, 244, 207, 0.30)', // bg-mint/30 de tus tarjetas
    text: '#113323',             // --deep
    textMuted: '#315C48',        // texto secundario legible
    border: '#315C48',           // --forest (bordes de inputs y controles)
    borderSubtle: 'rgba(49, 92, 72, 0.35)', // border-forest/35 de tus tarjetas
    disabled: '#688F7D',

    // 3. Estados del Sistema (alineados a brand-guidelines.md)
    success: '#A4F4CF',          // --mint
    info: '#A9C2B6',             // --sage
    warning: '#688F7D',          // --green
    error: '#B91C1C',            // --error-border
    errorText: '#7F1D1D',        // --error-text
    errorSurface: '#FEE2E2',     // --error-surface
    errorBorder: '#B91C1C',      // --error-border
};