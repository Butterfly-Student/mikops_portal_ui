import { createContext, useContext, useEffect, useState } from 'react'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

export type Style = 'vega' | 'nova' | 'maia' | 'lyra' | 'mira' | 'aurora'

const DEFAULT_STYLE: Style = 'vega'
const STYLE_COOKIE_NAME = 'style'
const STYLE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // 1 year

type StyleContextType = {
    style: Style
    setStyle: (style: Style) => void
    resetStyle: () => void
}

const StyleContext = createContext<StyleContextType | null>(null)

export function StyleProvider({ children }: { children: React.ReactNode }) {
    const [style, _setStyle] = useState<Style>(() => {
        const savedStyle = getCookie(STYLE_COOKIE_NAME)
        return (savedStyle as Style) || DEFAULT_STYLE
    })

    useEffect(() => {
        const applyStyle = (style: Style) => {
            const root = document.documentElement
            // Remove all existing style data attributes
            const styles: Style[] = ['vega', 'nova', 'maia', 'lyra', 'mira', 'aurora']
            styles.forEach((s) => {
                root.removeAttribute(`data-style-${s}`)
            })
            // Set the new style
            root.setAttribute('data-style', style)
        }

        applyStyle(style)
    }, [style])

    const setStyle = (style: Style) => {
        setCookie(STYLE_COOKIE_NAME, style, STYLE_COOKIE_MAX_AGE)
        _setStyle(style)
    }

    const resetStyle = () => {
        removeCookie(STYLE_COOKIE_NAME)
        _setStyle(DEFAULT_STYLE)
    }

    return (
        <StyleContext value={{ style, setStyle, resetStyle }}>
            {children}
        </StyleContext>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useStyle = () => {
    const context = useContext(StyleContext)
    if (!context) {
        throw new Error('useStyle must be used within a StyleProvider')
    }
    return context
}
