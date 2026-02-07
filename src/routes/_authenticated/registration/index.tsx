import { createFileRoute } from '@tanstack/react-router'
import { Registration } from '@/features/registration'

export const Route = createFileRoute('/_authenticated/registration/')({
  component: Registration,
})
