'use client';

import Link from 'next/link';
import { useActionState, useEffect, useRef } from 'react';
import { sendContact } from '@/actions/sendContact';
import { contactForm } from '@/content/pl';
import { Button } from '@/components/Button';
import {
  CONTACT_LIMITS,
  FORM_STARTED_AT_FIELD,
  INITIAL_CONTACT_STATE,
  type ContactFormState,
} from '@/lib/contactFormState';
import css from './ContactForm.module.css';

const { fields, consent, messages } = contactForm;

const NAME_ERROR_ID = 'contact-name-error';
const CONTACT_ERROR_ID = 'contact-contact-error';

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
  const startedAtRef = useRef<HTMLInputElement>(null);

  // Час, коли форма стала доступна. Сервер відсіює надто швидкі відправки (боти).
  // Залежність від state: після відправки React скидає поля форми, тож час ставимо знову.
  useEffect(() => {
    if (startedAtRef.current) {
      startedAtRef.current.value = String(Date.now());
    }
  }, [state]);

  // Після серверної валідації фокус — на перше поле з помилкою, щоб її одразу почули й побачили.
  useEffect(() => {
    if (state.status !== 'invalid') return;
    const firstInvalid = state.fieldErrors.name ? nameRef : contactRef;
    firstInvalid.current?.focus();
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
      noValidate
    >
      <div className={css.row}>
        <div className={css.field}>
          <label htmlFor="contact-name" className={css.label}>
            <span>
              {fields.name.label}
              <span aria-hidden="true"> *</span>
            </span>
            <input
              ref={nameRef}
              id="contact-name"
              name="name"
              type="text"
              required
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
              <span aria-hidden="true"> *</span>
            </span>
            {/* Без autoComplete="email": поле приймає й телефон. */}
            <input
              ref={contactRef}
              id="contact-contact"
              name="contact"
              type="text"
              required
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
          {fields.services.label}{' '}
          <span className={css.optional}>{contactForm.optionalHint}</span>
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
          {fields.message.label}{' '}
          <span className={css.optional}>{contactForm.optionalHint}</span>
        </span>
        <textarea
          id="contact-message"
          name="message"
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
      <input
        ref={startedAtRef}
        type="hidden"
        name={FORM_STARTED_AT_FIELD}
      />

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
      <p role="status" className={noteClass}>
        {getStatusText(state, isPending)}
      </p>
    </form>
  );
};
