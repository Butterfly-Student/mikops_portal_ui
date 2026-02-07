import { createContext, useContext, useEffect, useState } from 'react'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

export type LayoutDensity = 'comfortable' | 'compact' | 'spacious'

const DEFAULT_LAYOUT_DENSITY: LayoutDensity = 'comfortable'
const LAYOUT_DENSITY_COOKIE_NAME = 'layout-density'
const LAYOUT_DENSITY_COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // 1 year

type LayoutDensityContextType = {
    layoutDensity: LayoutDensity
    setLayoutDensity: (density: LayoutDensity) => void
    resetLayoutDensity: () => void
}

const LayoutDensityContext = createContext<LayoutDensityContextType | null>(null)

export function LayoutDensityProvider({
    children,
}: {
    children: React.ReactNode
}) {
    const [layoutDensity, _setLayoutDensity] = useState<LayoutDensity>(() => {
        const saved = getCookie(LAYOUT_DENSITY_COOKIE_NAME)
        return (saved as LayoutDensity) || DEFAULT_LAYOUT_DENSITY
    })

    useEffect(() => {
        const applyLayoutDensity = (density: LayoutDensity) => {
            const root = document.documentElement
            // Remove all existing layout density data attributes
            const densities: LayoutDensity[] = ['comfortable', 'compact', 'spacious']
            densities.forEach((d) => {
                root.removeAttribute(`data-layout-density-${d}`)
            })
            // Set the new layout density
            root.setAttribute('data-layout-density', density)
        }

        applyLayoutDensity(layoutDensity)
    }, [layoutDensity])

    const setLayoutDensity = (density: LayoutDensity) => {
        setCookie(LAYOUT_DENSITY_COOKIE_NAME, density, LAYOUT_DENSITY_COOKIE_MAX_AGE)
        _setLayoutDensity(density)
    }

    const resetLayoutDensity = () => {
        removeCookie(LAYOUT_DENSITY_COOKIE_NAME)
        _setLayoutDensity(DEFAULT_LAYOUT_DENSITY)
    }

    return (
        <LayoutDensityContext
            value={{ layoutDensity, setLayoutDensity, resetLayoutDensity }}
        >
            {children}
        </LayoutDensityContext>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useLayoutDensity = () => {
    const context = useContext(LayoutDensityContext)
    if (!context) {
        throw new Error('useLayoutDensity must be used within a LayoutDensityProvider')
    }
    return context
}
