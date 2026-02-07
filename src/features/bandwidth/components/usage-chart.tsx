import { useMemo, useState, useEffect } from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useBandwidth } from '@/context/bandwidth-context'
import { Skeleton } from '@/components/ui/skeleton'

export function UsageChart() {
  const { usageData, chartType, isLoading } = useBandwidth()
  const [containerHeight, setContainerHeight] = useState(280)

  useEffect(() => {
    const updateHeight = () => {
      if (typeof window !== 'undefined') {
        const width = window.innerWidth
        if (width < 640) {
          setContainerHeight(220)
        } else if (width < 1024) {
          setContainerHeight(280)
        } else {
          setContainerHeight(320)
        }
      }
    }

    updateHeight()
    window.addEventListener('resize', updateHeight)
    return () => window.removeEventListener('resize', updateHeight)
  }, [])

  const chartData = useMemo(() => {
    return usageData.map((point) => ({
      date: new Date(point.timestamp).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      rx: Math.round((point.rx / 1024) * 100) / 100,
      tx: Math.round((point.tx / 1024) * 100) / 100,
    }))
  }, [usageData])

  if (isLoading || usageData.length === 0) {
    return <Skeleton className='h-[280px] w-full rounded-lg' />
  }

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
          <p className='mb-1.5 font-medium text-xs'>{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className='flex items-center gap-2 text-xs'>
              <div
                className='h-2 w-2 rounded-full'
                style={{ backgroundColor: entry.color }}
              />
              <span className='text-muted-foreground'>{entry.name}:</span>
              <span className='font-semibold'>{entry.value.toFixed(2)} GB</span>
            </div>
          ))}
        </div>
      )
    }
    return null
  }

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640

  const renderChart = () => {
    const commonProps = {
      data: chartData,
      margin: { top: 5, right: 5, left: -15, bottom: 0 },
    }

    const axisProps = {
      xAxis: {
        dataKey: 'date' as const,
        tick: { fontSize: isMobile ? 9 : 11 },
        tickLine: false,
        axisLine: false,
        interval: isMobile
          ? ('preserveStartEnd' as const)
          : (0 as number | 'preserveStartEnd'),
      },
      yAxis: {
        tickFormatter: (val: number) => `${val.toFixed(1)}`,
        tick: { fontSize: isMobile ? 9 : 11 },
        tickLine: false,
        axisLine: false,
        width: isMobile ? 35 : 50,
      },
    }

    switch (chartType) {
      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid
              strokeDasharray='3 3'
              className='stroke-muted/30'
              vertical={false}
            />
            <XAxis {...axisProps.xAxis} />
            <YAxis {...axisProps.yAxis} />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey='rx'
              name='Download (GB)'
              fill='#3b82f6'
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey='tx'
              name='Upload (GB)'
              fill='#10b981'
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        )
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id='histRxGrad' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='#3b82f6' stopOpacity={0.25} />
                <stop offset='95%' stopColor='#3b82f6' stopOpacity={0} />
              </linearGradient>
              <linearGradient id='histTxGrad' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='#10b981' stopOpacity={0.25} />
                <stop offset='95%' stopColor='#10b981' stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray='3 3'
              className='stroke-muted/30'
              vertical={false}
            />
            <XAxis {...axisProps.xAxis} />
            <YAxis {...axisProps.yAxis} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type='monotone'
              dataKey='rx'
              name='Download (GB)'
              stroke='#3b82f6'
              fill='url(#histRxGrad)'
              strokeWidth={2}
            />
            <Area
              type='monotone'
              dataKey='tx'
              name='Upload (GB)'
              stroke='#10b981'
              fill='url(#histTxGrad)'
              strokeWidth={2}
            />
          </AreaChart>
        )
      default:
        return (
          <LineChart {...commonProps}>
            <CartesianGrid
              strokeDasharray='3 3'
              className='stroke-muted/30'
              vertical={false}
            />
            <XAxis {...axisProps.xAxis} />
            <YAxis {...axisProps.yAxis} />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type='monotone'
              dataKey='rx'
              name='Download (GB)'
              stroke='#3b82f6'
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 5, strokeWidth: 0 }}
            />
            <Line
              type='monotone'
              dataKey='tx'
              name='Upload (GB)'
              stroke='#10b981'
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 5, strokeWidth: 0 }}
            />
          </LineChart>
        )
    }
  }

  return (
    <div>
      <div className='w-full overflow-x-auto'>
        <ResponsiveContainer
          width='100%'
          minWidth={300}
          height={containerHeight}
        >
          {renderChart()}
        </ResponsiveContainer>
      </div>
      {/* Legend */}
      <div className='mt-3 flex items-center justify-center gap-4 text-xs text-muted-foreground'>
        <div className='flex items-center gap-1.5'>
          <div className='h-2.5 w-2.5 rounded-full bg-blue-500' />
          <span>Download (RX)</span>
        </div>
        <div className='flex items-center gap-1.5'>
          <div className='h-2.5 w-2.5 rounded-full bg-emerald-500' />
          <span>Upload (TX)</span>
        </div>
      </div>
    </div>
  )
}
