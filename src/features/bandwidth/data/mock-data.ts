import type {
  BandwidthDataPoint,
  CurrentUsage,
  UsageStats,
  TimeRange,
} from './schema'

export const mockCurrentUsage: CurrentUsage = {
  today: {
    rx: 3250,
    tx: 420,
    total: 3670,
  },
  thisMonth: {
    rx: 98750,
    tx: 12340,
    total: 111090,
  },
  planLimit: 500,
  percentageUsed: 22.2,
  remaining: 388.91,
}

export const mockUsageStats: UsageStats = {
  averageDaily: 3703,
  peakDay: {
    date: new Date('2026-01-18'),
    total: 8500,
  },
  peakHour: {
    hour: 20,
    averageRx: 450,
    averageTx: 120,
  },
  projectedUsage: 111,
  daysRemaining: 22,
}

export const generateBandwidthData = (
  range: TimeRange
): BandwidthDataPoint[] => {
  const data: BandwidthDataPoint[] = []
  const now = new Date()

  let points: number
  let intervalMs: number

  switch (range) {
    case '24h':
      points = 24
      intervalMs = 60 * 60 * 1000
      break
    case '7d':
      points = 7
      intervalMs = 24 * 60 * 60 * 1000
      break
    case '30d':
      points = 30
      intervalMs = 24 * 60 * 60 * 1000
      break
    case '90d':
      points = 12
      intervalMs = 7 * 24 * 60 * 60 * 1000
      break
    case '1y':
      points = 12
      intervalMs = 30 * 24 * 60 * 60 * 1000
      break
    default:
      points = 30
      intervalMs = 24 * 60 * 60 * 1000
  }

  for (let i = points; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * intervalMs)

    const baseRx =
      range === '24h' ? 150 + Math.random() * 100 : 3000 + Math.random() * 2000
    const baseTx =
      range === '24h' ? 30 + Math.random() * 20 : 400 + Math.random() * 300

    const isWeekend = timestamp.getDay() === 0 || timestamp.getDay() === 6
    const weekendMultiplier = isWeekend ? 1.4 : 1

    const hour = timestamp.getHours()
    const hourMultiplier =
      (hour >= 7 && hour <= 9) || (hour >= 18 && hour <= 23)
        ? 1.3
        : hour >= 1 && hour <= 5
          ? 0.4
          : 1

    const rx = Math.round(baseRx * weekendMultiplier * hourMultiplier)
    const tx = Math.round(baseTx * weekendMultiplier * hourMultiplier)

    data.push({
      timestamp,
      rx,
      tx,
      total: rx + tx,
      rxSpeed: Math.round((rx / (intervalMs / 1000)) * 8),
      txSpeed: Math.round((tx / (intervalMs / 1000)) * 8),
    })
  }

  return data
}
