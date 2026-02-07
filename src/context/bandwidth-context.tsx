import { createContext, useContext, useState, useCallback } from 'react'
import {
  mockCurrentUsage,
  generateBandwidthData,
} from '@/features/bandwidth/data/mock-data'
import {
  calculateUsageStats,
  type BandwidthDataPoint,
  type CurrentUsage,
  type UsageStats,
  type TimeRange,
  type ChartType,
} from '@/features/bandwidth/data/schema'

interface BandwidthContextType {
  usageData: BandwidthDataPoint[]
  currentUsage: CurrentUsage | null
  stats: UsageStats | null
  selectedTimeRange: TimeRange
  chartType: ChartType
  isLoading: boolean
  error: string | null

  fetchUsageData: (range?: TimeRange) => Promise<void>
  setTimeRange: (range: TimeRange) => void
  setChartType: (type: ChartType) => void
  refreshData: () => Promise<void>
}

const BandwidthContext = createContext<BandwidthContextType | null>(null)

export function BandwidthProvider({ children }: { children: React.ReactNode }) {
  const [usageData, setUsageData] = useState<BandwidthDataPoint[]>([])
  const [currentUsage, setCurrentUsage] = useState<CurrentUsage | null>(null)
  const [stats, setStats] = useState<UsageStats | null>(null)
  const [selectedTimeRange, setSelectedTimeRange] = useState<TimeRange>('30d')
  const [chartType, setChartType] = useState<ChartType>('line')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchUsageData = useCallback(async (range: TimeRange = '30d') => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))

      const data = generateBandwidthData(range)
      const computedStats = calculateUsageStats(data, 500)

      setUsageData(data)
      setCurrentUsage(mockCurrentUsage)
      setStats(computedStats)
    } catch (_err) {
      setError('Failed to fetch usage data')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const setTimeRange = useCallback(
    (range: TimeRange) => {
      setSelectedTimeRange(range)
      fetchUsageData(range)
    },
    [fetchUsageData]
  )

  const refreshData = useCallback(async () => {
    await fetchUsageData(selectedTimeRange)
  }, [fetchUsageData, selectedTimeRange])

  return (
    <BandwidthContext.Provider
      value={{
        usageData,
        currentUsage,
        stats,
        selectedTimeRange,
        chartType,
        isLoading,
        error,
        fetchUsageData,
        setTimeRange,
        setChartType,
        refreshData,
      }}
    >
      {children}
    </BandwidthContext.Provider>
  )
}

export function useBandwidth() {
  const context = useContext(BandwidthContext)
  if (!context) {
    throw new Error('useBandwidth must be used within BandwidthProvider')
  }
  return context
}
