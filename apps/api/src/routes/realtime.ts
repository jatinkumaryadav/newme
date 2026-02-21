import { Router } from 'express';
import { redisSub } from '../lib/redis.js';

export const realtimeRouter = Router();

realtimeRouter.get('/availability', async (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const handler = (_channel: string, message: string) => {
    res.write(`data: ${message}\n\n`);
  };

  await redisSub.subscribe('availability.updated');
  redisSub.on('message', handler);

  req.on('close', () => {
    redisSub.off('message', handler);
  });
});
