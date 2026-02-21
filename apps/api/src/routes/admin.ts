import { Router } from 'express';
import { prisma } from '../lib/prisma.js';

export const adminRouter = Router();

adminRouter.get('/analytics', async (_req, res) => {
  const [users, listings, bookings] = await Promise.all([
    prisma.user.count(),
    prisma.listing.count(),
    prisma.booking.count()
  ]);

  res.json({ users, listings, bookings });
});

adminRouter.post('/listings/:id/approve', async (req, res) => {
  const listing = await prisma.listing.update({
    where: { id: req.params.id },
    data: { status: 'APPROVED' }
  });

  res.json(listing);
});
