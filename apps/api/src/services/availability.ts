import { redisPub } from '../lib/redis.js';

export async function publishAvailability(listingId: string) {
  await redisPub.publish('availability.updated', JSON.stringify({ listingId, at: new Date().toISOString() }));
}
