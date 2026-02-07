import { createContext, useContext, useEffect, useState } from 'react'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

export type Radius = 'default' | 'none' | 'small' | 'medium' | 'large'

const DEFAULT_RADIUS: Radius = 'default'
const RADIUS_COOKIE_NAME = 'radius'
const RADIUS_COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // 1 year

type RadiusContextType = {
    radius: Radius
    setRadius: (radius: Radius) => void
    resetRadius: () => void
}

const RadiusContext = createContext<RadiusContextType | null>(null)

export function RadiusProvider({ children }: { children: React.ReactNode }) {
    const [radius, _setRadius] = useState<Radius>(() => {
        const savedRadius = getCookie(RADIUS_COOKIE_NAME)
        return (savedRadius as Radius) || DEFAULT_RADIUS
    })

    useEffect(() => {
        const applyRadius = (radius: Radius) => {
            const root = document.documentElement
            // Remove all existing radius data attributes
            const radiusOptions: Radius[] = ['default', 'none', 'small', 'medium', 'large']
            radiusOptions.forEach((r) => {
                root.removeAttribute(`data-radius-${r}`)
            })
            // Set the new radius
            root.setAttribute('data-radius', radius)
        }

        applyRadius(radius)
    }, [radius])

    const setRadius = (radius: Radius) => {
        setCookie(RADIUS_COOKIE_NAME, radius, RADIUS_COOKIE_MAX_AGE)
        _setRadius(radius)
    }

    const resetRadius = () => {
        removeCookie(RADIUS_COOKIE_NAME)
        _setRadius(DEFAULT_RADIUS)
    }

    return (
        <RadiusContext value={{ radius, setRadius, resetRadius }}>
            {children}
        </RadiusContext>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useRadius = () => {
    const context = useContext(RadiusContext)
    if (!context) {
        throw new Error('useRadius must be used within a RadiusProvider')
    }
    return context
}
