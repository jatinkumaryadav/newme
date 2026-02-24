import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function sendBookingEmail(to: string, subject: string, html: string) {
  if (!resend) return;
  await resend.emails.send({
    from: 'bookings@newme.app',
    to,
    subject,
    html
  });
}
