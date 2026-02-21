import { Router } from 'express';
import { bookingSchema } from '@newme/shared';
import { prisma } from '../lib/prisma.js';
import { stripe } from '../lib/stripe.js';
import { validate } from '../middleware/validate.js';
import { publishAvailability } from '../services/availability.js';
import { sendBookingEmail } from '../services/notification.js';

export const bookingsRouter = Router();

bookingsRouter.post('/availability', validate(bookingSchema), async (req, res) => {
  const { listingId, checkIn, checkOut } = req.body;
  const conflict = await prisma.booking.findFirst({
    where: {
      listingId,
      status: { in: ['PENDING', 'CONFIRMED'] },
      AND: [
        { checkIn: { lt: new Date(checkOut) } },
        { checkOut: { gt: new Date(checkIn) } }
      ]
    }
  });

  res.json({ available: !conflict });
});

bookingsRouter.post('/', validate(bookingSchema), async (req, res) => {
  const listing = await prisma.listing.findUnique({ where: { id: req.body.listingId } });
  if (!listing) return res.status(404).json({ error: 'Listing not found' });

  const paymentIntent = await stripe.paymentIntents.create({
    amount: listing.pricePerNight * req.body.guests,
    currency: 'usd',
    automatic_payment_methods: { enabled: true }
  });

  const booking = await prisma.booking.create({
    data: {
      ...req.body,
      guestId: req.header('x-user-id') ?? '',
      checkIn: new Date(req.body.checkIn),
      checkOut: new Date(req.body.checkOut),
      totalPrice: listing.pricePerNight * req.body.guests,
      serviceFee: 35,
      stripePaymentId: paymentIntent.id
    }
  });

  await publishAvailability(booking.listingId);
  if (req.header('x-user-email')) {
    await sendBookingEmail(req.header('x-user-email') as string, 'Booking initiated', '<p>Your booking is pending confirmation.</p>');
  }

  res.status(201).json({ booking, clientSecret: paymentIntent.client_secret });
});
