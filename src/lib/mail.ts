import nodemailer from 'nodemailer';

export function mailConfigured() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  const fixture = process.env.CI === 'true' && SMTP_HOST === '127.0.0.1' && SMTP_PORT === '1025';
  return Boolean(SMTP_HOST && (fixture || (SMTP_USER && SMTP_PASS)));
}

export async function sendMail(to: string, subject: string, text: string, replyTo?: string) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  const localFixture = process.env.CI === 'true' && SMTP_HOST === '127.0.0.1' && SMTP_PORT === '1025';
  if (!mailConfigured()) throw new Error('Mail unavailable');
  const port = Number(SMTP_PORT || 465);
  const mail = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465,
    requireTLS: port !== 465 && !localFixture,
    auth: SMTP_USER && SMTP_PASS ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    connectionTimeout: 6000, socketTimeout: 15000 });
  await mail.sendMail({ from: SMTP_USER || 'ci@example.test', to, subject, text, replyTo });
}
