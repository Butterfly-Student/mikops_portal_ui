import { createContext, useContext, useEffect, useState } from 'react'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

export type ShadowIntensity = 'none' | 'subtle' | 'medium' | 'strong'

const DEFAULT_SHADOW_INTENSITY: ShadowIntensity = 'medium'
const SHADOW_INTENSITY_COOKIE_NAME = 'shadow-intensity'
const SHADOW_INTENSITY_COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // 1 year

type ShadowIntensityContextType = {
    shadowIntensity: ShadowIntensity
    setShadowIntensity: (intensity: ShadowIntensity) => void
    resetShadowIntensity: () => void
}

const ShadowIntensityContext = createContext<ShadowIntensityContextType | null>(
    null
)

export function ShadowIntensityProvider({
    children,
}: {
    children: React.ReactNode
}) {
    const [shadowIntensity, _setShadowIntensity] = useState<ShadowIntensity>(
        () => {
            const saved = getCookie(SHADOW_INTENSITY_COOKIE_NAME)
            return (saved as ShadowIntensity) || DEFAULT_SHADOW_INTENSITY
        }
    )

    useEffect(() => {
        const applyShadowIntensity = (intensity: ShadowIntensity) => {
            const root = document.documentElement
            // Remove all existing shadow intensity data attributes
            const intensities: ShadowIntensity[] = ['none', 'subtle', 'medium', 'strong']
            intensities.forEach((i) => {
                root.removeAttribute(`data-shadow-intensity-${i}`)
            })
            // Set the new shadow intensity
            root.setAttribute('data-shadow-intensity', intensity)
        }

        applyShadowIntensity(shadowIntensity)
    }, [shadowIntensity])

    const setShadowIntensity = (intensity: ShadowIntensity) => {
        setCookie(
            SHADOW_INTENSITY_COOKIE_NAME,
            intensity,
            SHADOW_INTENSITY_COOKIE_MAX_AGE
        )
        _setShadowIntensity(intensity)
    }

    const resetShadowIntensity = () => {
        removeCookie(SHADOW_INTENSITY_COOKIE_NAME)
        _setShadowIntensity(DEFAULT_SHADOW_INTENSITY)
    }

    return (
        <ShadowIntensityContext
            value={{ shadowIntensity, setShadowIntensity, resetShadowIntensity }}
        >
            {children}
        </ShadowIntensityContext>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useShadowIntensity = () => {
    const context = useContext(ShadowIntensityContext)
    if (!context) {
        throw new Error(
            'useShadowIntensity must be used within a ShadowIntensityProvider'
        )
    }
    return context
}
