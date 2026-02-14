import type { ComponentType } from 'react';
import { lazy } from 'react';
import { requireAuth, requireRole } from './routeGuards';

export type ShellRoute = {
  path: string;
  element: ComponentType;
  guards?: Array<(C: ComponentType) => ComponentType>;
  exact?: boolean;
  title?: string;
};

const AgencyHome = lazy(() => import('@domains/agency/pages/AgencyHome'));
const BillingHome = lazy(() => import('@domains/billing/pages/BillingHome'));
const UserAdmin = lazy(() => import('@domains/users/pages/UserAdmin'));

export const shellRoutes: ShellRoute[] = [
  {
    path: '/',
    element: AgencyHome,
    exact: true,
    title: 'Agency Overview'
  },
  {
    path: '/billing',
    element: BillingHome,
    guards: [requireAuth],
    title: 'Billing'
  },
  {
    path: '/admin/users',
    element: UserAdmin,
    guards: [requireAuth, requireRole('admin')],
    title: 'User Admin'
  }
];