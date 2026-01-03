import { useEffect, useMemo, useState } from 'react'

function getSystemPref() {
    if (typeof window === 'undefined') return 'light'
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
}

export function useTheme() {
    const initial = useMemo(() => {
        if (typeof window === 'undefined') return 'light'

        const stored = window.localStorage.getItem('theme')
        if (stored === 'dark' || stored === 'light') return stored
        return getSystemPref()
    }, [])

    const [theme, setTheme] = useState(initial)

    useEffect(() => {
        const root = document.documentElement
        if (theme === 'dark') root.classList.add('dark')
        else root.classList.remove('dark')

        window.localStorage.setItem('theme', theme)
    }, [theme])

    return {
        theme,
        setTheme,
        toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
    }
}
