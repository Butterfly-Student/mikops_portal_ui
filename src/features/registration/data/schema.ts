import { z } from 'zod'

export const accountStatusSchema = z.enum(['pending', 'suspended', 'active'])
export type AccountStatus = z.infer<typeof accountStatusSchema>

export const registrationStepSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  status: z.enum(['completed', 'current', 'pending']),
  completedAt: z.coerce.date().optional(),
  completedBy: z.string().optional(),
})
export type RegistrationStep = z.infer<typeof registrationStepSchema>

export const pendingActionSchema = z.object({
  id: z.string(),
  type: z.enum([
    'verify_email',
    'upload_document',
    'pay_balance',
    'contact_support',
  ]),
  title: z.string(),
  description: z.string(),
  priority: z.enum(['high', 'medium', 'low']).default('medium'),
  deadline: z.coerce.date().optional(),
  actionUrl: z.string().optional(),
})
export type PendingAction = z.infer<typeof pendingActionSchema>

export const suspensionDetailsSchema = z.object({
  isSuspended: z.boolean(),
  suspendedAt: z.coerce.date().optional(),
  reason: z.string().optional(),
  originalReason: z.string().optional(),
  appealedAt: z.coerce.date().optional(),
  appealStatus: z.enum(['pending', 'approved', 'rejected']).optional(),
})
export type SuspensionDetails = z.infer<typeof suspensionDetailsSchema>

export const registrationDetailsSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  customerName: z.string(),
  email: z.string(),
  status: accountStatusSchema,
  registeredAt: z.coerce.date(),
  verifiedAt: z.coerce.date().optional(),
  activatedAt: z.coerce.date().optional(),
  lastLoginAt: z.coerce.date().optional(),
  steps: z.array(registrationStepSchema),
  pendingActions: z.array(pendingActionSchema),
  suspension: suspensionDetailsSchema.optional(),
})
export type RegistrationDetails = z.infer<typeof registrationDetailsSchema>
