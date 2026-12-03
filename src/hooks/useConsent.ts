import { useSyncExternalStore } from 'react';
import {
  readConsent,
  readServerConsent,
  subscribeToConsent,
} from '@/lib/consent';

// Поточний вибір відвідувача. На сервері й під час гідрації — 'unknown'.
export const useConsent = () =>
  useSyncExternalStore(subscribeToConsent, readConsent, readServerConsent);
