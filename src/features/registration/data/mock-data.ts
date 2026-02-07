import type { RegistrationDetails, AccountStatus } from './schema'

export const mockPendingRegistration: RegistrationDetails = {
  id: 'reg_001',
  customerId: 'cust_001',
  customerName: 'John Doe',
  email: 'john.doe@example.com',
  status: 'pending',
  registeredAt: new Date('2026-01-15'),
  verifiedAt: undefined,
  activatedAt: undefined,
  lastLoginAt: new Date('2026-01-20'),
  steps: [
    {
      id: 'step_1',
      title: 'Account Created',
      description: 'Your account has been successfully created',
      status: 'completed',
      completedAt: new Date('2026-01-15'),
    },
    {
      id: 'step_2',
      title: 'Email Verification',
      description: 'Please verify your email address to continue',
      status: 'current',
    },
    {
      id: 'step_3',
      title: 'Document Upload',
      description: 'Upload identification documents for verification',
      status: 'pending',
    },
    {
      id: 'step_4',
      title: 'Account Activation',
      description: 'Your account will be activated after verification',
      status: 'pending',
    },
  ],
  pendingActions: [
    {
      id: 'action_1',
      type: 'verify_email',
      title: 'Verify Email Address',
      description: 'Click the verification link sent to john.doe@example.com',
      priority: 'high',
      deadline: new Date('2026-01-22'),
      actionUrl: '/verify-email',
    },
    {
      id: 'action_2',
      type: 'upload_document',
      title: 'Upload ID Document',
      description: 'Upload a government-issued ID for identity verification',
      priority: 'medium',
      actionUrl: '/upload-document',
    },
  ],
}

export const mockSuspendedRegistration: RegistrationDetails = {
  id: 'reg_002',
  customerId: 'cust_002',
  customerName: 'Jane Smith',
  email: 'jane.smith@example.com',
  status: 'suspended',
  registeredAt: new Date('2025-10-01'),
  verifiedAt: new Date('2025-10-02'),
  activatedAt: new Date('2025-10-03'),
  lastLoginAt: new Date('2026-01-15'),
  steps: [
    {
      id: 'step_1',
      title: 'Account Created',
      description: 'Your account has been successfully created',
      status: 'completed',
      completedAt: new Date('2025-10-01'),
    },
    {
      id: 'step_2',
      title: 'Email Verification',
      description: 'Email verified successfully',
      status: 'completed',
      completedAt: new Date('2025-10-02'),
    },
    {
      id: 'step_3',
      title: 'Account Activated',
      description: 'Your account was fully activated',
      status: 'completed',
      completedAt: new Date('2025-10-03'),
    },
    {
      id: 'step_4',
      title: 'Account Suspended',
      description: 'Account access temporarily suspended',
      status: 'current',
    },
  ],
  pendingActions: [
    {
      id: 'action_1',
      type: 'pay_balance',
      title: 'Clear Outstanding Balance',
      description: 'Pay $239.97 to restore account access',
      priority: 'high',
      actionUrl: '/billing',
    },
    {
      id: 'action_2',
      type: 'contact_support',
      title: 'Contact Support Team',
      description: 'Reach out for assistance with your account',
      priority: 'medium',
      actionUrl: '/support',
    },
  ],
  suspension: {
    isSuspended: true,
    suspendedAt: new Date('2026-01-20'),
    reason: 'Payment overdue for more than 60 days',
    originalReason: 'Non-payment of monthly subscription fees',
  },
}

export const mockActiveRegistration: RegistrationDetails = {
  id: 'reg_003',
  customerId: 'cust_003',
  customerName: 'Bob Johnson',
  email: 'bob.johnson@example.com',
  status: 'active',
  registeredAt: new Date('2025-06-15'),
  verifiedAt: new Date('2025-06-16'),
  activatedAt: new Date('2025-06-16'),
  lastLoginAt: new Date('2026-01-20'),
  steps: [
    {
      id: 'step_1',
      title: 'Account Created',
      description: 'Your account has been successfully created',
      status: 'completed',
      completedAt: new Date('2025-06-15'),
    },
    {
      id: 'step_2',
      title: 'Email Verification',
      description: 'Email verified successfully',
      status: 'completed',
      completedAt: new Date('2025-06-16'),
    },
    {
      id: 'step_3',
      title: 'Account Activated',
      description: 'Your account is fully active and ready to use',
      status: 'completed',
      completedAt: new Date('2025-06-16'),
    },
  ],
  pendingActions: [],
}

export const getMockRegistrationData = (
  status: AccountStatus
): RegistrationDetails => {
  switch (status) {
    case 'pending':
      return mockPendingRegistration
    case 'suspended':
      return mockSuspendedRegistration
    case 'active':
      return mockActiveRegistration
  }
}
