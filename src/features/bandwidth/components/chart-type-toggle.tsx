import { BarChart3, LineChart, TrendingUp } from 'lucide-react'
import { useBandwidth } from '@/context/bandwidth-context'
import { Button } from '@/components/ui/button'

export function ChartTypeToggle() {
  const { chartType, setChartType } = useBandwidth()

  return (
    <div className='flex items-center gap-1 rounded-lg bg-muted p-1'>
      <Button
        variant={chartType === 'line' ? 'default' : 'ghost'}
        size='sm'
        onClick={() => setChartType('line')}
        className='h-7 px-2 text-xs'
      >
        <LineChart className='h-3.5 w-3.5' />
        <span className='ml-1 hidden sm:inline'>Line</span>
      </Button>
      <Button
        variant={chartType === 'bar' ? 'default' : 'ghost'}
        size='sm'
        onClick={() => setChartType('bar')}
        className='h-7 px-2 text-xs'
      >
        <BarChart3 className='h-3.5 w-3.5' />
        <span className='ml-1 hidden sm:inline'>Bar</span>
      </Button>
      <Button
        variant={chartType === 'area' ? 'default' : 'ghost'}
        size='sm'
        onClick={() => setChartType('area')}
        className='h-7 px-2 text-xs'
      >
        <TrendingUp className='h-3.5 w-3.5' />
        <span className='ml-1 hidden sm:inline'>Area</span>
      </Button>
    </div>
  )
}
