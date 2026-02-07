import { createContext, useContext, useEffect, useState } from 'react'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

export type MenuColor = 'default' | 'follow-base-color'
export type MenuAccent = 'subtle' | 'strong'

const DEFAULT_MENU_COLOR: MenuColor = 'default'
const DEFAULT_MENU_ACCENT: MenuAccent = 'subtle'
const MENU_COLOR_COOKIE_NAME = 'menu-color'
const MENU_ACCENT_COOKIE_NAME = 'menu-accent'
const MENU_COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // 1 year

type MenuContextType = {
    menuColor: MenuColor
    setMenuColor: (menuColor: MenuColor) => void
    menuAccent: MenuAccent
    setMenuAccent: (menuAccent: MenuAccent) => void
    resetMenu: () => void
}

const MenuContext = createContext<MenuContextType | null>(null)

export function MenuProvider({ children }: { children: React.ReactNode }) {
    const [menuColor, _setMenuColor] = useState<MenuColor>(() => {
        const saved = getCookie(MENU_COLOR_COOKIE_NAME)
        return (saved as MenuColor) || DEFAULT_MENU_COLOR
    })

    const [menuAccent, _setMenuAccent] = useState<MenuAccent>(() => {
        const saved = getCookie(MENU_ACCENT_COOKIE_NAME)
        return (saved as MenuAccent) || DEFAULT_MENU_ACCENT
    })

    useEffect(() => {
        const applyMenuColor = (menuColor: MenuColor) => {
            const root = document.documentElement
            root.setAttribute('data-menu-color', menuColor)
        }

        applyMenuColor(menuColor)
    }, [menuColor])

    useEffect(() => {
        const applyMenuAccent = (menuAccent: MenuAccent) => {
            const root = document.documentElement
            root.setAttribute('data-menu-accent', menuAccent)
        }

        applyMenuAccent(menuAccent)
    }, [menuAccent])

    const setMenuColor = (menuColor: MenuColor) => {
        setCookie(MENU_COLOR_COOKIE_NAME, menuColor, MENU_COOKIE_MAX_AGE)
        _setMenuColor(menuColor)
    }

    const setMenuAccent = (menuAccent: MenuAccent) => {
        setCookie(MENU_ACCENT_COOKIE_NAME, menuAccent, MENU_COOKIE_MAX_AGE)
        _setMenuAccent(menuAccent)
    }

    const resetMenu = () => {
        removeCookie(MENU_COLOR_COOKIE_NAME)
        removeCookie(MENU_ACCENT_COOKIE_NAME)
        _setMenuColor(DEFAULT_MENU_COLOR)
        _setMenuAccent(DEFAULT_MENU_ACCENT)
    }

    return (
        <MenuContext
            value={{ menuColor, setMenuColor, menuAccent, setMenuAccent, resetMenu }}
        >
            {children}
        </MenuContext>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useMenu = () => {
    const context = useContext(MenuContext)
    if (!context) {
        throw new Error('useMenu must be used within a MenuProvider')
    }
    return context
}
