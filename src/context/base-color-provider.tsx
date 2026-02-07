import { createContext, useContext, useEffect, useState } from 'react'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

export type BaseColor = 'neutral' | 'stone' | 'zinc' | 'gray' | 'slate' | 'sand' | 'rose'

const DEFAULT_BASE_COLOR: BaseColor = 'neutral'
const BASE_COLOR_COOKIE_NAME = 'base-color'
const BASE_COLOR_COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // 1 year

type BaseColorContextType = {
    baseColor: BaseColor
    setBaseColor: (baseColor: BaseColor) => void
    resetBaseColor: () => void
}

const BaseColorContext = createContext<BaseColorContextType | null>(null)

export function BaseColorProvider({ children }: { children: React.ReactNode }) {
    const [baseColor, _setBaseColor] = useState<BaseColor>(() => {
        const savedBaseColor = getCookie(BASE_COLOR_COOKIE_NAME)
        return (savedBaseColor as BaseColor) || DEFAULT_BASE_COLOR
    })

    useEffect(() => {
        const applyBaseColor = (baseColor: BaseColor) => {
            const root = document.documentElement
            // Remove all existing base color data attributes
            const baseColors: BaseColor[] = ['neutral', 'stone', 'zinc', 'gray', 'slate', 'sand', 'rose']
            baseColors.forEach((bc) => {
                root.removeAttribute(`data-base-color-${bc}`)
            })
            // Set the new base color
            root.setAttribute('data-base-color', baseColor)
        }

        applyBaseColor(baseColor)
    }, [baseColor])

    const setBaseColor = (baseColor: BaseColor) => {
        setCookie(BASE_COLOR_COOKIE_NAME, baseColor, BASE_COLOR_COOKIE_MAX_AGE)
        _setBaseColor(baseColor)
    }

    const resetBaseColor = () => {
        removeCookie(BASE_COLOR_COOKIE_NAME)
        _setBaseColor(DEFAULT_BASE_COLOR)
    }

    return (
        <BaseColorContext value={{ baseColor, setBaseColor, resetBaseColor }}>
            {children}
        </BaseColorContext>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useBaseColor = () => {
    const context = useContext(BaseColorContext)
    if (!context) {
        throw new Error('useBaseColor must be used within a BaseColorProvider')
    }
    return context
}
