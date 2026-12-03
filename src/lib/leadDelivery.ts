// Серверний модуль: імпортується лише з Server Action, ключі в браузер не потрапляють.
// server-only перетворює випадковий імпорт у клієнтський компонент на помилку збірки.
import 'server-only';
import { contactForm } from '@/content/pl';
import { isContactEmail, type ContactLead } from '@/lib/contactSchema';

const TELEGRAM_API_URL = 'https://api.telegram.org';
const RESEND_API_URL = 'https://api.resend.com/emails';
const REQUEST_TIMEOUT_MS = 8000;
const EMAIL_SUBJECT_PREFIX = 'Nowe zapytanie ze strony';
const EMPTY_VALUE = '—';

// Ім'я йде в тему листа: переноси рядків і таби там не потрібні (і можуть зламати заголовок).
const toSingleLine = (value: string) => value.replace(/[\r\n\t]+/g, ' ');

// Текст сповіщення — для Романа, тому українською.
const formatLead = (lead: ContactLead) => {
  const serviceLabels = contactForm.fields.services.options
    .filter((option) => lead.services.includes(option.id))
    .map((option) => option.label);

  return [
    'Нова заявка з сайту',
    '',
    `Ім'я: ${lead.name}`,
    `Контакт: ${lead.contact}`,
    `Послуги: ${serviceLabels.join(', ') || EMPTY_VALUE}`,
    `Про фірму: ${lead.message || EMPTY_VALUE}`,
  ].join('\n');
};

const postJson = async (
  url: string,
  body: unknown,
  headers: Record<string, string> = {},
) => {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  // Без URL у тексті помилки: в адресі Telegram API є токен бота.
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
};

// Лише message, без cause: у деталях мережевої помилки може бути адреса запиту.
const describeError = (reason: unknown) =>
  reason instanceof Error ? reason.message : 'unknown error';

type Channel = {
  name: string;
  send: (lead: ContactLead) => Promise<void>;
};

const getTelegramChannel = (): Channel | null => {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return null;

  return {
    name: 'telegram',
    // Без parse_mode: текст від відвідувача не треба екранувати під Markdown.
    send: (lead) =>
      postJson(`${TELEGRAM_API_URL}/bot${token}/sendMessage`, {
        chat_id: chatId,
        text: formatLead(lead),
      }),
  };
};

const getEmailChannel = (): Channel | null => {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL_TO;
  const from = process.env.CONTACT_EMAIL_FROM;
  if (!apiKey || !to || !from) return null;

  return {
    name: 'email',
    send: (lead) =>
      postJson(
        RESEND_API_URL,
        {
          from,
          to,
          subject: `${EMAIL_SUBJECT_PREFIX}: ${toSingleLine(lead.name)}`,
          text: formatLead(lead),
          // Якщо клієнт залишив e-mail — «Відповісти» в пошті піде одразу йому.
          ...(isContactEmail(lead.contact) && { reply_to: lead.contact }),
        },
        { Authorization: `Bearer ${apiKey}` },
      ),
  };
};

/** Надсилає заявку в усі налаштовані канали. true — якщо дійшла хоча б в один. */
export const deliverLead = async (lead: ContactLead) => {
  const channels = [getTelegramChannel(), getEmailChannel()].filter(
    (channel) => channel !== null,
  );

  if (channels.length === 0) {
    console.error('Contact form: no delivery channel is configured');
    return false;
  }

  const results = await Promise.allSettled(
    channels.map((channel) => channel.send(lead)),
  );

  results.forEach((result, index) => {
    if (result.status === 'rejected') {
      console.error(
        `Contact form: ${channels[index].name} delivery failed: ${describeError(result.reason)}`,
      );
    }
  });

  return results.some((result) => result.status === 'fulfilled');
};
