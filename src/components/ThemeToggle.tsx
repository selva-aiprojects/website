import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export function ThemeToggle() {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)

    useEffect(() => setMounted(true), [])

    const isDark = theme === 'dark'

    return (
        <button
            type="button"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-prof-border bg-white px-2.5 text-[11px] font-semibold text-prof-navy shadow-sm transition hover:border-prof-blue hover:text-prof-blue sm:h-10 sm:gap-2 sm:px-3 sm:text-xs"
            aria-label={mounted ? `Switch to ${isDark ? 'light' : 'dark'} theme` : 'Theme toggle'}
            title={mounted ? `Switch to ${isDark ? 'light' : 'dark'} theme` : 'Theme toggle'}
        >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
            <span>{mounted ? (isDark ? 'Light' : 'Dark') : 'Theme'}</span>
        </button>
    )
}
