import { z } from 'zod';

const usPhoneNational = z
  .string()
  .trim()
  .transform((raw) => {
    const digits = raw.replace(/\D/g, '');
    return digits.length === 11 && digits.startsWith('1')
      ? digits.slice(1)
      : digits;
  })
  .refine(
    (national) => /^[2-9]\d{2}[2-9]\d{6}$/.test(national),
    'Enter a valid U.S. phone number, for example (407) 363-9151.',
  );

export const createSupportTicketSchema = z.object({
  name: z.string().trim().min(1).max(180),
  email: z.email().max(180),
  country: z.literal('US'),
  phone: usPhoneNational,
  subject: z.string().trim().min(1).max(180),
  message: z.string().trim().min(1).max(3000),
});

export type CreateSupportTicket = z.infer<typeof createSupportTicketSchema>;
