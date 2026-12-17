import { z } from 'zod';

export const sendMailSchema = z.object({
  to: z.email().max(180),
  subject: z.string().trim().min(1).max(180),
  body: z.string().trim().min(1).max(5000),
  html: z.string().trim().min(1).max(100_000).optional(),
  replyTo: z.email().max(180).optional(),
});

export type SendMail = z.infer<typeof sendMailSchema>;
