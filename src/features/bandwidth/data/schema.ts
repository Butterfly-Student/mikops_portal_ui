import { z } from 'zod'

export const timeRangeSchema = z.enum(['24h', '7d', '30d', '90d', '1y'])
export type TimeRange = z.infer<typeof timeRangeSchema>

export const chartTypeSchema = z.enum(['line', 'bar', 'area'])
export type ChartType = z.infer<typeof chartTypeSchema>

export const bandwidthDataPointSchema = z.object({
  timestamp: z.coerce.date(),
  rx: z.number(),
  tx: z.number(),
  total: z.number(),
  rxSpeed: z.number(),
  txSpeed: z.number(),
})
export type BandwidthDataPoint = z.infer<typeof bandwidthDataPointSchema>

export const currentUsageSchema = z.object({
  today: z.object({
    rx: z.number(),
    tx: z.number(),
    total: z.number(),
  }),
  thisMonth: z.object({
    rx: z.number(),
    tx: z.number(),
    total: z.number(),
  }),
  planLimit: z.number(),
  percentageUsed: z.number(),
  remaining: z.number(),
})
export type CurrentUsage = z.infer<typeof currentUsageSchema>

export const usageStatsSchema = z.object({
  averageDaily: z.number(),
  peakDay: z.object({
    date: z.coerce.date(),
    total: z.number(),
  }),
  peakHour: z.object({
    hour: z.number(),
    averageRx: z.number(),
    averageTx: z.number(),
  }),
  projectedUsage: z.number(),
  daysRemaining: z.number(),
})
export type UsageStats = z.infer<typeof usageStatsSchema>

export const formatBytes = (bytes: number, decimals = 2): string => {
  if (bytes === 0) return '0 B'

  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return parseFloat((bytes / Math.pow(k, i)).toFixed(decimals)) + ' ' + sizes[i]
}

export const calculateUsageStats = (
  data: BandwidthDataPoint[],
  _planLimitGB: number,
  daysInMonth: number = 30
): UsageStats => {
  const totalDays = data.length
  const totalRx = data.reduce((sum, p) => sum + p.rx, 0)
  const totalTx = data.reduce((sum, p) => sum + p.tx, 0)
  const total = totalRx + totalTx

  const averageDaily = total / totalDays

  const peakDayPoint = data.reduce(
    (max, p) => (p.total > max.total ? p : max),
    data[0]
  )

  const today = new Date()
  const daysElapsed = today.getDate()
  const daysRemaining = daysInMonth - daysElapsed
  const projectedUsage = ((total / daysElapsed) * daysInMonth) / 1024

  return {
    averageDaily: Math.round(averageDaily),
    peakDay: {
      date: peakDayPoint.timestamp,
      total: peakDayPoint.total,
    },
    peakHour: {
      hour: 20,
      averageRx: Math.round(totalRx / totalDays),
      averageTx: Math.round(totalTx / totalDays),
    },
    projectedUsage: Math.round(projectedUsage),
    daysRemaining,
  }
}
