import { createContext, useContext, useState, useCallback } from 'react'
import { getMockRegistrationData } from '@/features/registration/data/mock-data'
import type {
  RegistrationDetails,
  AccountStatus,
} from '@/features/registration/data/schema'

interface RegistrationContextType {
  registrationDetails: RegistrationDetails | null
  accountStatus: AccountStatus | null
  isLoading: boolean
  error: string | null

  fetchRegistrationStatus: () => Promise<void>
  resendVerification: () => Promise<void>
  contactSupport: () => void

  isActive: boolean
  isPending: boolean
  isSuspended: boolean
  canAccessFeatures: boolean
}

const RegistrationContext = createContext<RegistrationContextType | null>(null)

export function RegistrationProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [registrationDetails, setRegistrationDetails] =
    useState<RegistrationDetails | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const accountStatus = registrationDetails?.status || null

  const fetchRegistrationStatus = useCallback(async () => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))
      const mockData = getMockRegistrationData('active')
      setRegistrationDetails(mockData)
    } catch (_err) {
      // Silently handle error for mock data
    } finally {
      setIsLoading(false)
    }
  }, [])

  const resendVerification = useCallback(async () => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
    } finally {
      setIsLoading(false)
    }
  }, [])

  const contactSupport = useCallback(() => {
    window.location.href = '/support'
  }, [])

  const isActive = accountStatus === 'active'
  const isPending = accountStatus === 'pending'
  const isSuspended = accountStatus === 'suspended'
  const canAccessFeatures = accountStatus === 'active'

  return (
    <RegistrationContext.Provider
      value={{
        registrationDetails,
        accountStatus,
        isLoading,
        error: null,
        fetchRegistrationStatus,
        resendVerification,
        contactSupport,
        isActive,
        isPending,
        isSuspended,
        canAccessFeatures,
      }}
    >
      {children}
    </RegistrationContext.Provider>
  )
}

export function useRegistration() {
  const context = useContext(RegistrationContext)
  if (!context) {
    throw new Error('useRegistration must be used within RegistrationProvider')
  }
  return context
}
