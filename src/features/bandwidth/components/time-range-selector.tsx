import { useBandwidth } from '@/context/bandwidth-context'
import { Button } from '@/components/ui/button'
import type { TimeRange } from '@/features/bandwidth/data/schema'

const timeRanges: { value: TimeRange; label: string; shortLabel: string }[] = [
  { value: '24h', label: '24 Hours', shortLabel: '24h' },
  { value: '7d', label: '7 Days', shortLabel: '7d' },
  { value: '30d', label: '30 Days', shortLabel: '30d' },
  { value: '90d', label: '90 Days', shortLabel: '90d' },
  { value: '1y', label: '1 Year', shortLabel: '1y' },
]

export function TimeRangeSelector() {
  const { selectedTimeRange, setTimeRange } = useBandwidth()

  return (
    <div className='flex items-center gap-1 overflow-x-auto rounded-lg bg-muted p-1'>
      {timeRanges.map((range) => (
        <Button
          key={range.value}
          variant={selectedTimeRange === range.value ? 'default' : 'ghost'}
          size='sm'
          onClick={() => setTimeRange(range.value)}
          className='min-w-fit px-2.5 text-xs sm:px-3 sm:text-sm'
        >
          <span className='sm:hidden'>{range.shortLabel}</span>
          <span className='hidden sm:inline'>{range.label}</span>
        </Button>
      ))}
    </div>
  )
}
