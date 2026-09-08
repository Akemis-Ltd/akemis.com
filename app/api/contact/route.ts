import nodemailer from 'nodemailer';
import { createContactHandler } from '@/lib/contact-handler';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT || 465);
  const configured = Boolean(user && pass && [465, 587].includes(port));
  return createContactHandler({
    configured,
    from: process.env.MAIL_FROM || user,
  }, async mail => {
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port, secure: port === 465, requireTLS: true,
      auth: { user, pass },
      connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 10_000,
      disableFileAccess: true, disableUrlAccess: true,
    });
    return transport.sendMail(mail);
  })(request);
}
