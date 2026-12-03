'use client';

import Link from 'next/link';
import { useActionState, useEffect, useRef } from 'react';
import { sendContact } from '@/actions/sendContact';
import { contactForm } from '@/content/pl';
import { Button } from '@/components/Button';
import {
  CONTACT_LIMITS,
  FORM_FILL_TIME_FIELD,
  INITIAL_CONTACT_STATE,
  type ContactFormState,
} from '@/lib/contactFormState';
import css from './ContactForm.module.css';

const { fields, consent, messages } = contactForm;

const NAME_ERROR_ID = 'contact-name-error';
const CONTACT_ERROR_ID = 'contact-contact-error';

type RequirementMarkProps = {
  isRequired: boolean;
};

// «*» для обов'язкових (скрінрідер дізнається з атрибута required), «(opcjonalnie)» — для решти.
const RequirementMark = ({ isRequired }: RequirementMarkProps) =>
  isRequired ? (
    <span aria-hidden="true"> *</span>
  ) : (
    <>
      {' '}
      <span className={css.optional}>{contactForm.optionalHint}</span>
    </>
  );

const getStatusText = (state: ContactFormState, isPending: boolean) => {
  if (isPending) return messages.sending;
  switch (state.status) {
    case 'success':
      return messages.success;
    case 'error':
      return messages.error;
    case 'rateLimited':
      return messages.rateLimited;
    default:
      return contactForm.note;
  }
};

export const ContactForm = () => {
  const [state, formAction, isPending] = useActionState(
    sendContact,
    INITIAL_CONTACT_STATE,
  );
  const { values, fieldErrors } = state;
  const nameRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const fillTimeRef = useRef<HTMLInputElement>(null);
  const startedAtRef = useRef<number | null>(null);

  // Відлік заповнення — з появи форми й заново лише після успішної відправки.
  // Після помилки валідації таймер не скидаємо: інакше швидкий повторний клік
  // сервер прийняв би за бота й показав фейковий «успіх».
  useEffect(() => {
    if (state.status === 'idle' || state.status === 'success') {
      startedAtRef.current = performance.now();
    }
  }, [state]);

  // Тривалість рахуємо в момент відправки: React читає FormData вже після onSubmit.
  const handleSubmit = () => {
    if (fillTimeRef.current && startedAtRef.current !== null) {
      const fillTimeMs = performance.now() - startedAtRef.current;
      fillTimeRef.current.value = String(Math.round(fillTimeMs));
    }
  };

  // Після серверної валідації фокус — на перше поле з помилкою, щоб її одразу почули й побачили.
  useEffect(() => {
    if (state.status !== 'invalid') return;
    const firstInvalid = state.fieldErrors.name ? nameRef : contactRef;
    firstInvalid.current?.focus();
  }, [state]);

  // На час відправки кнопка disabled, і браузер скидає фокус на body: з клавіатури
  // людина опинилась би на початку сторінки. Повертаємо фокус на повідомлення про результат.
  useEffect(() => {
    if (state.status === 'idle' || state.status === 'invalid') return;
    if (document.activeElement === document.body) statusRef.current?.focus();
  }, [state]);

  const isAlert = state.status === 'error' || state.status === 'rateLimited';
  const isSuccess = state.status === 'success';

  const noteClass = [
    css.note,
    isAlert && css.noteAlert,
    isSuccess && css.noteSuccess,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    // noValidate: інакше порожні поля підсвічує браузер своєю мовою, а не польськими текстами з сервера.
    <form
      aria-label={contactForm.ariaLabel}
      className={css.form}
      action={formAction}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className={css.row}>
        <div className={css.field}>
          <label htmlFor="contact-name" className={css.label}>
            <span>
              {fields.name.label}
              <RequirementMark isRequired={fields.name.isRequired} />
            </span>
            <input
              ref={nameRef}
              id="contact-name"
              name="name"
              type="text"
              required={fields.name.isRequired}
              maxLength={CONTACT_LIMITS.name}
              autoComplete="given-name"
              placeholder={fields.name.placeholder}
              defaultValue={values.name}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? NAME_ERROR_ID : undefined}
              className={css.input}
            />
          </label>
          {fieldErrors.name && (
            <span id={NAME_ERROR_ID} className={css.fieldError}>
              {fieldErrors.name}
            </span>
          )}
        </div>
        <div className={css.field}>
          <label htmlFor="contact-contact" className={css.label}>
            <span>
              {fields.contact.label}
              <RequirementMark isRequired={fields.contact.isRequired} />
            </span>
            {/* Без autoComplete="email": поле приймає й телефон. */}
            <input
              ref={contactRef}
              id="contact-contact"
              name="contact"
              type="text"
              required={fields.contact.isRequired}
              maxLength={CONTACT_LIMITS.contact}
              placeholder={fields.contact.placeholder}
              defaultValue={values.contact}
              aria-invalid={Boolean(fieldErrors.contact)}
              aria-describedby={
                fieldErrors.contact ? CONTACT_ERROR_ID : undefined
              }
              className={css.input}
            />
          </label>
          {fieldErrors.contact && (
            <span id={CONTACT_ERROR_ID} className={css.fieldError}>
              {fieldErrors.contact}
            </span>
          )}
        </div>
      </div>

      <fieldset className={css.fieldset}>
        <legend className={css.legend}>
          {fields.services.label}
          <RequirementMark isRequired={fields.services.isRequired} />
        </legend>
        <div className={css.options}>
          {fields.services.options.map((option) => (
            <label key={option.id} className={css.option}>
              <input
                type="checkbox"
                name="services"
                value={option.id}
                defaultChecked={values.services.includes(option.id)}
                className={css.checkbox}
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label htmlFor="contact-message" className={css.label}>
        <span>
          {fields.message.label}
          <RequirementMark isRequired={fields.message.isRequired} />
        </span>
        <textarea
          id="contact-message"
          name="message"
          required={fields.message.isRequired}
          rows={2}
          maxLength={CONTACT_LIMITS.message}
          placeholder={fields.message.placeholder}
          defaultValue={values.message}
          className={`${css.input} ${css.textarea}`}
        />
      </label>

      {/* Пастка для ботів: прихована від людей і скрінрідерів, поза порядком Tab. */}
      <div className={css.honeypot} aria-hidden="true">
        <label htmlFor="contact-website">{contactForm.honeypotLabel}</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <input ref={fillTimeRef} type="hidden" name={FORM_FILL_TIME_FIELD} />

      <p className={css.consent}>
        {consent.before}
        <Link href={consent.href} className={css.consentLink}>
          {consent.linkLabel}
        </Link>
        {consent.after}
      </p>

      <Button
        type="submit"
        size="lg"
        className={css.submit}
        isDisabled={isPending}
      >
        {isPending ? messages.sending : contactForm.submit}
      </Button>
      <p ref={statusRef} role="status" tabIndex={-1} className={noteClass}>
        {getStatusText(state, isPending)}
      </p>
    </form>
  );
};
