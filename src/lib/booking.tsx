import { z } from 'zod';

export const EVENT_TYPES = [
  'Wedding Photography',
  'Traditional Wedding',
  'Graduation Photography',
  'Birthday Photography',
  'Couples Session',
  'Lifestyle Session',
  'Family Portraits',
  'Corporate Photography',
  'Event Coverage',
  'Creative Shoot',
  'Other',
] as const;

export const bookingSchema = z.object({
  name: z.string().trim().min(1, 'Full name is required').max(120),
  email: z.string().trim().toLowerCase().email('Enter a valid email').max(254),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+\d\s()-]*$/, 'Enter a valid phone number')
    .optional()
    .or(z.literal('')),
  eventType: z.enum(EVENT_TYPES, { message: 'Please select an event type' }),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date')
    .optional()
    .or(z.literal('')),
  message: z.string().trim().max(2000).optional().or(z.literal('')),
  // Honeypot: real users never fill this.
  website: z.string().max(0).optional().or(z.literal('')),
});

export type BookingInput = z.infer<typeof bookingSchema>;