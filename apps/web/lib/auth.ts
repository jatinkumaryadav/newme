import NextAuth from 'next-auth';
import GitHub from 'next-auth/providers/github';
import Google from 'next-auth/providers/google';
import Email from 'next-auth/providers/email';

export const { handlers, auth } = NextAuth({
  providers: [
    GitHub,
    Google,
    Email({ server: process.env.POSTMARK_SERVER_TOKEN ? { host: 'smtp.postmarkapp.com', port: 587, auth: { user: process.env.POSTMARK_SERVER_TOKEN, pass: process.env.POSTMARK_SERVER_TOKEN } } : undefined, from: 'auth@newme.app' })
  ],
  pages: {
    signIn: '/login'
  }
});
