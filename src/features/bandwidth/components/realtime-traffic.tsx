import { useState, useEffect, useRef, useCallback } from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Activity,
  Pause,
  Play,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface TrafficDataPoint {
  time: string
  rx: number
  tx: number
}

function generateRealtimePoint(): { rx: number; tx: number } {
  const hour = new Date().getHours()
  const isNight = hour >= 0 && hour < 6
  const isPeak = (hour >= 19 && hour <= 23) || (hour >= 7 && hour <= 9)

  const baseRx = isNight ? 5 : isPeak ? 45 : 25
  const baseTx = isNight ? 2 : isPeak ? 15 : 8

  const noise = () => (Math.random() - 0.5) * 2
  const spike = Math.random() > 0.92 ? Math.random() * 30 : 0

  return {
    rx: Math.max(0.5, baseRx + noise() * 10 + spike),
    tx: Math.max(0.2, baseTx + noise() * 4 + (spike > 0 ? spike * 0.3 : 0)),
  }
}

function formatSpeed(mbps: number): string {
  if (mbps >= 1000) return `${(mbps / 1000).toFixed(1)} Gbps`
  if (mbps >= 1) return `${mbps.toFixed(1)} Mbps`
  return `${(mbps * 1000).toFixed(0)} Kbps`
}

const MAX_POINTS = 60

export function RealtimeTraffic() {
  const [data, setData] = useState<TrafficDataPoint[]>([])
  const [isPaused, setIsPaused] = useState(false)
  const [currentRx, setCurrentRx] = useState(0)
  const [currentTx, setCurrentTx] = useState(0)
  const [peakRx, setPeakRx] = useState(0)
  const [peakTx, setPeakTx] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const addPoint = useCallback(() => {
    const point = generateRealtimePoint()
    const now = new Date()
    const timeStr = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    })

    setCurrentRx(point.rx)
    setCurrentTx(point.tx)
    setPeakRx((prev) => Math.max(prev, point.rx))
    setPeakTx((prev) => Math.max(prev, point.tx))

    setData((prev) => {
      const next = [...prev, { time: timeStr, rx: point.rx, tx: point.tx }]
      if (next.length > MAX_POINTS) return next.slice(-MAX_POINTS)
      return next
    })
  }, [])

  useEffect(() => {
    // Initialize with some data
    const initial: TrafficDataPoint[] = []
    const now = Date.now()
    for (let i = MAX_POINTS; i >= 0; i--) {
      const t = new Date(now - i * 1000)
      const p = generateRealtimePoint()
      initial.push({
        time: t.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }),
        rx: p.rx,
        tx: p.tx,
      })
    }
    setData(initial)
    const last = initial[initial.length - 1]
    setCurrentRx(last.rx)
    setCurrentTx(last.tx)
    setPeakRx(Math.max(...initial.map((p) => p.rx)))
    setPeakTx(Math.max(...initial.map((p) => p.tx)))
  }, [])

  useEffect(() => {
    if (isPaused) {
      if (intervalRef.current) clearInterval(intervalRef.current)
      return
    }
    intervalRef.current = setInterval(addPoint, 1000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isPaused, addPoint])

  const CustomTooltip = ({
    active,
    payload,
    label,
  }: {
    active?: boolean
    payload?: Array<{ value: number; name: string; color: string }>
    label?: string
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className='rounded-lg border border-border bg-background/95 p-2.5 shadow-xl backdrop-blur-sm'>
          <p className='mb-1.5 font-mono text-xs text-muted-foreground'>
            {label}
          </p>
          {payload.map((entry, index) => (
            <div key={index} className='flex items-center gap-2 text-xs'>
              <div
                className='h-2 w-2 rounded-full'
                style={{ backgroundColor: entry.color }}
              />
              <span className='text-muted-foreground'>{entry.name}:</span>
              <span className='font-semibold'>{formatSpeed(entry.value)}</span>
            </div>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <Card className='overflow-hidden'>
      <CardHeader className='pb-3'>
        <div className='flex items-center justify-between'>
          <CardTitle className='flex items-center gap-2 text-base'>
            <div className='relative'>
              <Activity className='h-4 w-4' />
              {!isPaused && (
                <span className='absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-500'>
                  <span className='absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-75' />
                </span>
              )}
            </div>
            Real-Time Traffic
          </CardTitle>
          <Button
            variant='ghost'
            size='icon'
            className='h-8 w-8'
            onClick={() => setIsPaused((p) => !p)}
          >
            {isPaused ? (
              <Play className='h-3.5 w-3.5' />
            ) : (
              <Pause className='h-3.5 w-3.5' />
            )}
          </Button>
        </div>
      </CardHeader>

      <CardContent className='space-y-4 pt-0'>
        {/* Live speed indicators */}
        <div className='grid grid-cols-2 gap-3'>
          <div className='rounded-lg border bg-blue-50/50 p-3 dark:bg-blue-950/20'>
            <div className='mb-1 flex items-center gap-1.5'>
              <ArrowDownToLine className='h-3.5 w-3.5 text-blue-500' />
              <span className='text-xs font-medium text-muted-foreground'>
                Download (RX)
              </span>
            </div>
            <p
              className={cn(
                'font-mono text-xl font-bold tabular-nums text-blue-600 dark:text-blue-400',
                'transition-all duration-300'
              )}
            >
              {formatSpeed(currentRx)}
            </p>
            <p className='mt-0.5 font-mono text-[10px] text-muted-foreground'>
              Peak: {formatSpeed(peakRx)}
            </p>
          </div>
          <div className='rounded-lg border bg-emerald-50/50 p-3 dark:bg-emerald-950/20'>
            <div className='mb-1 flex items-center gap-1.5'>
              <ArrowUpFromLine className='h-3.5 w-3.5 text-emerald-500' />
              <span className='text-xs font-medium text-muted-foreground'>
                Upload (TX)
              </span>
            </div>
            <p
              className={cn(
                'font-mono text-xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400',
                'transition-all duration-300'
              )}
            >
              {formatSpeed(currentTx)}
            </p>
            <p className='mt-0.5 font-mono text-[10px] text-muted-foreground'>
              Peak: {formatSpeed(peakTx)}
            </p>
          </div>
        </div>

        {/* Real-time chart */}
        <div className='-mx-2'>
          <ResponsiveContainer width='100%' height={200}>
            <AreaChart
              data={data}
              margin={{ top: 5, right: 5, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id='rxGradient' x1='0' y1='0' x2='0' y2='1'>
                  <stop offset='5%' stopColor='#3b82f6' stopOpacity={0.3} />
                  <stop offset='95%' stopColor='#3b82f6' stopOpacity={0} />
                </linearGradient>
                <linearGradient id='txGradient' x1='0' y1='0' x2='0' y2='1'>
                  <stop offset='5%' stopColor='#10b981' stopOpacity={0.3} />
                  <stop offset='95%' stopColor='#10b981' stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray='3 3'
                className='stroke-muted/30'
                vertical={false}
              />
              <XAxis
                dataKey='time'
                tick={{ fontSize: 9 }}
                tickLine={false}
                axisLine={false}
                interval='preserveStartEnd'
                minTickGap={60}
              />
              <YAxis
                tick={{ fontSize: 9 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v: number) => `${v.toFixed(0)}`}
                width={35}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type='monotone'
                dataKey='rx'
                name='Download'
                stroke='#3b82f6'
                fill='url(#rxGradient)'
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
              <Area
                type='monotone'
                dataKey='tx'
                name='Upload'
                stroke='#10b981'
                fill='url(#txGradient)'
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className='flex items-center justify-center gap-4 text-xs text-muted-foreground'>
          <div className='flex items-center gap-1.5'>
            <div className='h-2.5 w-2.5 rounded-full bg-blue-500' />
            <span>Download (RX)</span>
          </div>
          <div className='flex items-center gap-1.5'>
            <div className='h-2.5 w-2.5 rounded-full bg-emerald-500' />
            <span>Upload (TX)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
