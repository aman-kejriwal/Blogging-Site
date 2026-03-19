import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    resolvedTheme: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getSystemTheme(): 'light' | 'dark' {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme: Theme, isInitial = false) {
    const resolved = theme === 'system' ? getSystemTheme() : theme;
    const isCurrentlyDark = document.documentElement.classList.contains('dark');
    const isNextDark = resolved === 'dark';

    if (isCurrentlyDark === isNextDark) {
        return resolved;
    }

    if (isInitial || !(document as any).startViewTransition) {
        document.documentElement.classList.toggle('dark', isNextDark);
        return resolved;
    }

    const transition = (document as any).startViewTransition(() => {
        document.documentElement.classList.toggle('dark', isNextDark);
    });

    transition.ready.then(() => {
        const x = window.innerWidth / 2;
        const y = window.innerHeight / 2;
        const endRadius = Math.hypot(x, y);

        document.documentElement.animate(
            {
                clipPath: isNextDark
                    ? [
                          `circle(${endRadius}px at ${x}px ${y}px)`,
                          `circle(0px at ${x}px ${y}px)`,
                      ]
                    : [
                          `circle(0px at ${x}px ${y}px)`,
                          `circle(${endRadius}px at ${x}px ${y}px)`,
                      ],
            },
            {
                duration: 500,
                easing: 'ease-in-out',
                pseudoElement: isNextDark
                    ? '::view-transition-old(root)'
                    : '::view-transition-new(root)',
                fill: 'forwards',
            }
        );
    });

    return resolved;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setThemeState] = useState<Theme>(() => {
        const saved = localStorage.getItem('theme') as Theme | null;
        return saved && ['light', 'dark', 'system'].includes(saved) ? saved : 'system';
    });
    const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>(() => applyTheme(theme, true));

    const setTheme = (newTheme: Theme) => {
        localStorage.setItem('theme', newTheme);
        setThemeState(newTheme);
    };

    // Apply theme on change
    useEffect(() => {
        setResolvedTheme(applyTheme(theme));
    }, [theme]);

    // Listen for OS theme changes when in 'system' mode
    useEffect(() => {
        if (theme !== 'system') return;
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        const handler = () => setResolvedTheme(applyTheme('system'));
        mq.addEventListener('change', handler);
        return () => mq.removeEventListener('change', handler);
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
    return ctx;
}
