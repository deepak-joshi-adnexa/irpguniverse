import nodemailer from 'nodemailer';
export async function sendMail(to: string, subject: string, text: string, replyTo?: string) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) throw new Error('Mail unavailable');
  const port = Number(SMTP_PORT || 465);
  const mail = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS }, connectionTimeout: 6000, socketTimeout: 15000 });
  await mail.sendMail({ from: SMTP_USER, to, subject, text, replyTo });
}
