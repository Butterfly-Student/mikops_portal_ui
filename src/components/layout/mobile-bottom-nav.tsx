import { Link, useLocation } from '@tanstack/react-router'
import { CreditCard, Activity, Shield, Settings, Home } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useIsMobile } from '@/hooks/use-mobile'

interface NavItem {
  label: string
  icon: React.ComponentType<{ className?: string }>
  href: string
  badge?: string | number
}

const navItems: NavItem[] = [
  { label: 'Home', icon: Home, href: '/' },
  { label: 'Billing', icon: CreditCard, href: '/billing' },
  { label: 'Usage', icon: Activity, href: '/bandwidth' },
  { label: 'Status', icon: Shield, href: '/registration' },
  { label: 'Settings', icon: Settings, href: '/settings' },
]

export function MobileBottomNav() {
  const location = useLocation()
  const isMobile = useIsMobile()

  if (!isMobile) {
    return null
  }

  return (
    <nav
      className={cn(
        'fixed right-0 bottom-0 left-0 z-50',
        'border-t border-border bg-background',
        'pb-safe pt-2',
        'shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]',
        'bg-background/95 backdrop-blur-lg'
      )}
      aria-label='Mobile navigation'
    >
      <div className='flex h-16 items-center justify-around'>
        {navItems.map((item) => {
          const isActive = location.pathname === item.href

          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                'flex flex-col items-center justify-center',
                'h-full min-w-0 flex-1',
                'transition-colors duration-200',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                'pt-2 pb-2',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
              aria-current={isActive ? 'page' : undefined}
            >
              <div className='relative'>
                <item.icon
                  className={cn(
                    'h-5 w-5',
                    isActive && 'scale-110 transition-transform'
                  )}
                />
                {item.badge && (
                  <span
                    className={cn(
                      'absolute -top-1 -right-1',
                      'h-4 w-4 rounded-full',
                      'bg-destructive font-medium text-[10px]',
                      'flex items-center justify-center',
                      'text-white'
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
              <span className='mt-1 max-w-[60px] truncate font-medium text-[10px]'>
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
