import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { listingsRouter } from './routes/listings.js';
import { bookingsRouter } from './routes/bookings.js';
import { adminRouter } from './routes/admin.js';
import { uploadsRouter } from './routes/uploads.js';
import { webhooksRouter } from './routes/webhooks.js';
import { realtimeRouter } from './routes/realtime.js';
import { validateEnv } from './config/env.js';
import { healthRouter } from './routes/health.js';

validateEnv();

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.NEXTAUTH_URL, credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 800,
    standardHeaders: true,
    legacyHeaders: false
  })
);

app.use('/', healthRouter);
app.use('/api/listings', listingsRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/admin', adminRouter);
app.use('/api/uploads', uploadsRouter);
app.use('/api/webhooks', webhooksRouter);
app.use('/api/realtime', realtimeRouter);

const port = Number(process.env.PORT ?? 3001);

process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down API process');
  process.exit(0);
});
app.listen(port, () => console.log(`API running on :${port}`));
