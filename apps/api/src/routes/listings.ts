import { Router } from 'express';
import { listingSchema, listingSearchSchema } from '@newme/shared';
import { prisma } from '../lib/prisma.js';
import { validate } from '../middleware/validate.js';

export const listingsRouter = Router();

listingsRouter.get('/', async (req, res) => {
  const filters = listingSearchSchema.parse(req.query);
  const listings = await prisma.listing.findMany({
    where: {
      status: 'APPROVED',
      city: filters.city ? { contains: filters.city, mode: 'insensitive' } : undefined,
      country: filters.country ? { contains: filters.country, mode: 'insensitive' } : undefined,
      pricePerNight: {
        gte: filters.minPrice,
        lte: filters.maxPrice
      },
      maxGuests: { gte: filters.guests }
    },
    take: 30
  });

  res.json(listings);
});

listingsRouter.post('/', validate(listingSchema), async (req, res) => {
  const listing = await prisma.listing.create({
    data: {
      ...req.body,
      ownerId: req.header('x-user-id') ?? '',
      status: 'PENDING'
    }
  });

  res.status(201).json(listing);
});
