'use server';

import { headers } from 'next/headers';
import { contactSchema } from '@/lib/contactSchema';
import {
  EMPTY_CONTACT_VALUES,
  type ContactFieldErrors,
  type ContactFormState,
  type ContactFormValues,
} from '@/lib/contactFormState';
import { deliverLead } from '@/lib/leadDelivery';
import { checkRateLimit } from '@/lib/rateLimit';

// Приховане поле-пастка: людина його не бачить, боти заповнюють.
const HONEYPOT_FIELD = 'website';
const UNKNOWN_CLIENT = 'unknown';

const readString = (formData: FormData, key: string) => {
  const value = formData.get(key);
  return typeof value === 'string' ? value : '';
};

const readValues = (formData: FormData): ContactFormValues => ({
  name: readString(formData, 'name'),
  contact: readString(formData, 'contact'),
  services: formData
    .getAll('services')
    .filter((value) => typeof value === 'string'),
  message: readString(formData, 'message'),
});

// x-real-ip Vercel ставить сам — клієнт його не підмінить; x-forwarded-for — запасний варіант поза Vercel.
const getClientKey = async () => {
  const requestHeaders = await headers();
  const realIp = requestHeaders.get('x-real-ip')?.trim();
  const forwardedFor = requestHeaders
    .get('x-forwarded-for')
    ?.split(',')[0]
    ?.trim();
  return realIp || forwardedFor || UNKNOWN_CLIENT;
};

export async function sendContact(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const values = readValues(formData);

  // Ботові показуємо «успіх», щоб він не підбирав обхід.
  if (readString(formData, HONEYPOT_FIELD)) {
    return { status: 'success', values: EMPTY_CONTACT_VALUES, fieldErrors: {} };
  }

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: ContactFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if ((field === 'name' || field === 'contact') && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
    // Помилка в полі без власного повідомлення (послуги, задовге повідомлення) — загальна.
    const status = Object.keys(fieldErrors).length > 0 ? 'invalid' : 'error';
    return { status, values, fieldErrors };
  }

  if (!checkRateLimit(await getClientKey())) {
    return { status: 'rateLimited', values, fieldErrors: {} };
  }

  const isDelivered = await deliverLead(parsed.data);
  if (!isDelivered) {
    return { status: 'error', values, fieldErrors: {} };
  }

  return { status: 'success', values: EMPTY_CONTACT_VALUES, fieldErrors: {} };
}
