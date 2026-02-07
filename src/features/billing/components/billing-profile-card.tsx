import { CreditCard, Calendar, Mail, MapPin } from 'lucide-react'
import { useBilling } from '@/context/billing-context'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export function BillingProfileCard() {
  const { billingProfile, isLoading } = useBilling()

  if (isLoading || !billingProfile) {
    return <Skeleton className='h-[260px] w-full rounded-xl' />
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  const infoItems = [
    {
      icon: Mail,
      label: 'Account',
      value: billingProfile.customerName,
      sub: billingProfile.email,
    },
    {
      icon: CreditCard,
      label: 'Payment',
      value: billingProfile.paymentMethod.replace('_', ' '),
      badge: billingProfile.autoRenew ? 'Auto-Renew' : 'Manual',
    },
    {
      icon: Calendar,
      label: 'Next Billing',
      value: formatDate(billingProfile.nextBillingDate),
    },
    {
      icon: MapPin,
      label: 'Address',
      value: billingProfile.address,
    },
  ]

  return (
    <Card>
      <CardHeader className='pb-3'>
        <div className='flex items-center justify-between'>
          <CardTitle className='text-base'>Subscription</CardTitle>
          <Badge variant='secondary' className='text-xs'>
            {billingProfile.planName}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className='space-y-3'>
        {infoItems.map((item) => {
          const Icon = item.icon
          return (
            <div key={item.label} className='flex items-start gap-3'>
              <div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted'>
                <Icon className='h-4 w-4 text-muted-foreground' />
              </div>
              <div className='min-w-0 flex-1'>
                <p className='text-[10px] sm:text-xs text-muted-foreground'>
                  {item.label}
                </p>
                <div className='flex items-center gap-2'>
                  <p className='truncate text-sm font-medium capitalize'>
                    {item.value}
                  </p>
                  {item.badge && (
                    <Badge
                      variant={
                        billingProfile.autoRenew ? 'default' : 'outline'
                      }
                      className='text-[10px] px-1.5 py-0'
                    >
                      {item.badge}
                    </Badge>
                  )}
                </div>
                {item.sub && (
                  <p className='truncate text-xs text-muted-foreground'>
                    {item.sub}
                  </p>
                )}
              </div>
            </div>
          )
        })}

        {/* Monthly Amount */}
        <div className='mt-4 rounded-lg bg-muted/50 p-3'>
          <p className='text-xs text-muted-foreground'>Monthly Amount</p>
          <p className='font-bold text-2xl tabular-nums'>
            ${billingProfile.monthlyAmount.toFixed(2)}
            <span className='ml-1 font-normal text-xs text-muted-foreground'>
              {billingProfile.currency}
            </span>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
