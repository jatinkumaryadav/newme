import { z } from 'zod';

export const listingSearchSchema = z.object({
  city: z.string().optional(),
  country: z.string().optional(),
  guests: z.coerce.number().min(1).max(16).default(1),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
  checkIn: z.string().optional(),
  checkOut: z.string().optional()
});

export const bookingSchema = z.object({
  listingId: z.string().cuid(),
  checkIn: z.string(),
  checkOut: z.string(),
  guests: z.number().min(1).max(16)
});

export const listingSchema = z.object({
  title: z.string().min(8),
  description: z.string().min(50),
  city: z.string().min(2),
  country: z.string().min(2),
  address: z.string().min(5),
  latitude: z.number(),
  longitude: z.number(),
  pricePerNight: z.number().min(10),
  maxGuests: z.number().min(1),
  bedrooms: z.number().min(1),
  bathrooms: z.number().min(1),
  amenities: z.array(z.string()).default([]),
  photos: z.array(z.string().url()).default([])
});

export type ListingSearchInput = z.infer<typeof listingSearchSchema>;
export type BookingInput = z.infer<typeof bookingSchema>;
export type ListingInput = z.infer<typeof listingSchema>;
