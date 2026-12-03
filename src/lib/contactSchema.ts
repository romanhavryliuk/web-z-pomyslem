// Лише сервер: модуль тягне zod, тому клієнтська форма його не імпортує.
import 'server-only';
import { z } from 'zod';
import { contactForm } from '@/content/pl';
import { CONTACT_LIMITS } from '@/lib/contactFormState';

const MIN_PHONE_DIGITS = 9;
const PHONE_PATTERN = /^\+?[\d\s()-]+$/;

const isKnownService = (value: string) =>
  contactForm.fields.services.options.some((option) => option.id === value);

const isEmail = (value: string) => z.email().safeParse(value).success;

const isPhone = (value: string) =>
  PHONE_PATTERN.test(value) &&
  value.replace(/\D/g, '').length >= MIN_PHONE_DIGITS;

const { messages } = contactForm;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, messages.nameInvalid)
    .max(CONTACT_LIMITS.name, messages.nameInvalid),
  contact: z
    .string()
    .trim()
    .max(CONTACT_LIMITS.contact, messages.contactInvalid)
    .refine((value) => isEmail(value) || isPhone(value), {
      error: messages.contactInvalid,
    }),
  services: z
    .array(z.string().refine(isKnownService))
    .max(contactForm.fields.services.options.length),
  message: z.string().trim().max(CONTACT_LIMITS.message),
});

export type ContactLead = z.infer<typeof contactSchema>;

export const isContactEmail = isEmail;
