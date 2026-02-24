import { describe, expect, it } from 'vitest';
import { bookingSchema, listingSearchSchema } from '../../shared/src/schemas';

describe('shared validation schemas', () => {
  it('parses listing search', () => {
    const parsed = listingSearchSchema.parse({ city: 'Miami', guests: '2' });
    expect(parsed.guests).toBe(2);
  });

  it('rejects invalid booking payload', () => {
    const result = bookingSchema.safeParse({ listingId: '123', guests: 0 });
    expect(result.success).toBe(false);
  });
});
