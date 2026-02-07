import { Check, Circle, Clock, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useRegistration } from '@/context/registration-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function StatusTimeline() {
  const { registrationDetails, isLoading, accountStatus } = useRegistration()

  if (isLoading || !registrationDetails) {
    return null
  }

  const steps = registrationDetails.steps

  return (
    <Card>
      <CardHeader className='pb-3'>
        <CardTitle className='text-base'>Registration Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div className='relative'>
          {/* Vertical line */}
          <div className='absolute top-0 bottom-0 left-[15px] w-px bg-border' />

          <div className='space-y-4'>
            {steps.map((step, index) => {
              const isCompleted = step.status === 'completed'
              const isCurrent = step.status === 'current'
              const isPending = step.status === 'pending'
              const isFailed =
                accountStatus === 'suspended' && step.status === 'current'
              const isLast = index === steps.length - 1

              return (
                <div key={step.id} className='relative flex items-start gap-3 pl-9'>
                  {/* Status circle */}
                  <div
                    className={cn(
                      'absolute left-0 flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full border-2',
                      isCompleted &&
                        'border-emerald-500 bg-emerald-500 text-white',
                      isCurrent &&
                        !isFailed &&
                        'border-amber-500 bg-amber-500 text-white',
                      isFailed && 'border-red-500 bg-red-500 text-white',
                      isPending && 'border-muted-foreground/30 bg-background'
                    )}
                  >
                    {isCompleted && <Check className='h-3.5 w-3.5' />}
                    {isCurrent && !isFailed && (
                      <Clock className='h-3.5 w-3.5 animate-pulse' />
                    )}
                    {isFailed && <X className='h-3.5 w-3.5' />}
                    {isPending && (
                      <Circle className='h-3 w-3 text-muted-foreground/40' />
                    )}
                  </div>

                  <div className={cn('flex-1 pb-1', !isLast && 'pb-0')}>
                    <div className='flex items-baseline justify-between gap-2'>
                      <p
                        className={cn(
                          'text-sm font-medium',
                          isCompleted && 'text-foreground',
                          isCurrent &&
                            !isFailed &&
                            'text-amber-600 dark:text-amber-400',
                          isFailed && 'text-red-600 dark:text-red-400',
                          isPending && 'text-muted-foreground'
                        )}
                      >
                        {step.title}
                      </p>
                      {step.completedAt && (
                        <span className='shrink-0 text-[10px] text-muted-foreground'>
                          {new Date(step.completedAt).toLocaleDateString(
                            'en-US',
                            { month: 'short', day: 'numeric' }
                          )}
                        </span>
                      )}
                    </div>
                    <p
                      className={cn(
                        'mt-0.5 text-xs',
                        isFailed
                          ? 'text-red-500 dark:text-red-400'
                          : 'text-muted-foreground'
                      )}
                    >
                      {step.description}
                    </p>

                    {isFailed && registrationDetails.suspension && (
                      <div className='mt-2 rounded-lg border border-red-200 bg-red-50 p-2 dark:border-red-800/50 dark:bg-red-950/30'>
                        <p className='text-xs text-red-700 dark:text-red-300'>
                          Suspended:{' '}
                          {new Date(
                            registrationDetails.suspension.suspendedAt!
                          ).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
