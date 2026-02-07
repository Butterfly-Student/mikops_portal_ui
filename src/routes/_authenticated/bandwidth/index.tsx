import { createFileRoute } from '@tanstack/react-router'
import { Bandwidth } from '@/features/bandwidth'

export const Route = createFileRoute('/_authenticated/bandwidth/')({
  component: Bandwidth,
})
