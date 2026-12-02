// Стан форми, який повертає Server Action sendContact.
// values — щоб після помилки поля не очищались (React скидає форму після action).
// Модуль спільний для клієнта й сервера, тому без zod.

// Ліміти — і в maxLength полів, і в серверній схемі: браузерні обмеження легко обійти.
export const CONTACT_LIMITS = {
  name: 80,
  contact: 120,
  message: 2000,
} as const;

// Приховане поле з часом, коли форма стала доступна (мс від epoch). Ставить клієнт, перевіряє сервер.
export const FORM_STARTED_AT_FIELD = 'startedAt';

export type ContactFormValues = {
  name: string;
  contact: string;
  services: string[];
  message: string;
};

export type ContactFieldErrors = Partial<Record<'name' | 'contact', string>>;

export type ContactFormState = {
  status: 'idle' | 'success' | 'invalid' | 'error' | 'rateLimited';
  values: ContactFormValues;
  fieldErrors: ContactFieldErrors;
};

export const EMPTY_CONTACT_VALUES: ContactFormValues = {
  name: '',
  contact: '',
  services: [],
  message: '',
};

export const INITIAL_CONTACT_STATE: ContactFormState = {
  status: 'idle',
  values: EMPTY_CONTACT_VALUES,
  fieldErrors: {},
};
