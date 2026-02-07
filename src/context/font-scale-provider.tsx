import { createContext, useContext, useEffect, useState } from 'react'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

export type FontScale = 'small' | 'normal' | 'large' | 'extra-large'

const DEFAULT_FONT_SCALE: FontScale = 'normal'
const FONT_SCALE_COOKIE_NAME = 'font-scale'
const FONT_SCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // 1 year

type FontScaleContextType = {
    fontScale: FontScale
    setFontScale: (scale: FontScale) => void
    resetFontScale: () => void
}

const FontScaleContext = createContext<FontScaleContextType | null>(null)

export function FontScaleProvider({
    children,
}: {
    children: React.ReactNode
}) {
    const [fontScale, _setFontScale] = useState<FontScale>(() => {
        const saved = getCookie(FONT_SCALE_COOKIE_NAME)
        return (saved as FontScale) || DEFAULT_FONT_SCALE
    })

    useEffect(() => {
        const applyFontScale = (scale: FontScale) => {
            const root = document.documentElement
            // Remove all existing font scale data attributes
            const scales: FontScale[] = ['small', 'normal', 'large', 'extra-large']
            scales.forEach((s) => {
                root.removeAttribute(`data-font-scale-${s}`)
            })
            // Set the new font scale
            root.setAttribute('data-font-scale', scale)
        }

        applyFontScale(fontScale)
    }, [fontScale])

    const setFontScale = (scale: FontScale) => {
        setCookie(FONT_SCALE_COOKIE_NAME, scale, FONT_SCALE_COOKIE_MAX_AGE)
        _setFontScale(scale)
    }

    const resetFontScale = () => {
        removeCookie(FONT_SCALE_COOKIE_NAME)
        _setFontScale(DEFAULT_FONT_SCALE)
    }

    return (
        <FontScaleContext value={{ fontScale, setFontScale, resetFontScale }}>
            {children}
        </FontScaleContext>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useFontScale = () => {
    const context = useContext(FontScaleContext)
    if (!context) {
        throw new Error('useFontScale must be used within a FontScaleProvider')
    }
    return context
}
