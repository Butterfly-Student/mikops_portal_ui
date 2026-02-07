import { createContext, useContext, useEffect, useState } from 'react'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

export type AccentColor =
    | 'gray'
    | 'amber'
    | 'blue'
    | 'cyan'
    | 'emerald'
    | 'fuchsia'
    | 'green'
    | 'indigo'
    | 'lime'
    | 'orange'
    | 'pink'
    | 'purple'
    | 'red'
    | 'rose'
    | 'sky'
    | 'teal'
    | 'yellow'

const DEFAULT_ACCENT_COLOR: AccentColor = 'blue'
const ACCENT_COLOR_COOKIE_NAME = 'accent-color'
const ACCENT_COLOR_COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // 1 year

type AccentColorContextType = {
    accentColor: AccentColor
    setAccentColor: (accentColor: AccentColor) => void
    resetAccentColor: () => void
}

const AccentColorContext = createContext<AccentColorContextType | null>(null)

export function AccentColorProvider({
    children,
}: {
    children: React.ReactNode
}) {
    const [accentColor, _setAccentColor] = useState<AccentColor>(() => {
        const saved = getCookie(ACCENT_COLOR_COOKIE_NAME)
        return (saved as AccentColor) || DEFAULT_ACCENT_COLOR
    })

    useEffect(() => {
        const applyAccentColor = (accentColor: AccentColor) => {
            const root = document.documentElement
            // Remove all existing accent color data attributes
            const accentColors: AccentColor[] = [
                'gray',
                'amber',
                'blue',
                'cyan',
                'emerald',
                'fuchsia',
                'green',
                'indigo',
                'lime',
                'orange',
                'pink',
                'purple',
                'red',
                'rose',
                'sky',
                'teal',
                'yellow',
            ]
            accentColors.forEach((ac) => {
                root.removeAttribute(`data-accent-color-${ac}`)
            })
            // Set the new accent color
            root.setAttribute('data-accent-color', accentColor)
        }

        applyAccentColor(accentColor)
    }, [accentColor])

    const setAccentColor = (accentColor: AccentColor) => {
        setCookie(ACCENT_COLOR_COOKIE_NAME, accentColor, ACCENT_COLOR_COOKIE_MAX_AGE)
        _setAccentColor(accentColor)
    }

    const resetAccentColor = () => {
        removeCookie(ACCENT_COLOR_COOKIE_NAME)
        _setAccentColor(DEFAULT_ACCENT_COLOR)
    }

    return (
        <AccentColorContext
            value={{ accentColor, setAccentColor, resetAccentColor }}
        >
            {children}
        </AccentColorContext>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAccentColor = () => {
    const context = useContext(AccentColorContext)
    if (!context) {
        throw new Error('useAccentColor must be used within an AccentColorProvider')
    }
    return context
}
