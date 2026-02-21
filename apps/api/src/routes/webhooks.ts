import { Router } from 'express';
import { stripe } from '../lib/stripe.js';

export const webhooksRouter = Router();

webhooksRouter.post('/stripe', expressRaw, (req, res) => {
  const sig = req.headers['stripe-signature'];
  try {
    stripe.webhooks.constructEvent(req.body, sig as string, process.env.STRIPE_WEBHOOK_SECRET ?? '');
    res.status(200).send('ok');
  } catch {
    res.status(400).send('invalid signature');
  }
});

function expressRaw(req: any, _res: any, next: any) {
  const chunks: Buffer[] = [];
  req.on('data', (chunk: Buffer) => chunks.push(chunk));
  req.on('end', () => {
    req.body = Buffer.concat(chunks);
    next();
  });
}
