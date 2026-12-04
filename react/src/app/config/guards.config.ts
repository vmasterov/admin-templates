import { guestOnly, requireAuth } from '@/shared/lib/router/guards';
import type { routes } from '@/shared/config/router.config.ts';

export const guardsConfig = [
  guestOnly<typeof routes>('articles'),
  requireAuth<typeof routes>('login'),
];
