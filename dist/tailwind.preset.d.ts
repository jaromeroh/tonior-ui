/**
 * Tailwind CSS Preset para @tonior/ui
 *
 * Uso en tailwind.config.ts:
 * import toniorPreset from '@tonior/ui/tailwind'
 *
 * export default {
 *   presets: [toniorPreset],
 *   // ... resto de config
 * }
 */
declare const toniorPreset: {
    theme: {
        extend: {
            colors: {
                background: string;
                foreground: string;
                surface: string;
                card: string;
                "text-primary": string;
                "text-muted": string;
                border: string;
                "border-hover": string;
                "accent-violet": string;
                "accent-blue": string;
                "accent-cyan": string;
            };
            borderRadius: {
                DEFAULT: string;
                lg: string;
                xl: string;
            };
            boxShadow: {
                sm: string;
                md: string;
                lg: string;
            };
            fontFamily: {
                sans: string[];
                mono: string[];
            };
            animation: {
                "fade-in": string;
            };
            keyframes: {
                "fade-in": {
                    from: {
                        opacity: string;
                        transform: string;
                    };
                    to: {
                        opacity: string;
                        transform: string;
                    };
                };
            };
        };
    };
};

export { toniorPreset as default };
