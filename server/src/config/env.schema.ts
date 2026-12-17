import { z } from 'zod';

export const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  DATABASE_FILE: z.string().min(1).default('data/support.db'),
  CORS_ORIGIN: z.string().url().default('http://localhost:5173'),
  SUPPORT_TEAM_EMAIL: z.email(),
  MICROSOFT_TENANT_ID: z.string().min(1),
  MICROSOFT_CLIENT_ID: z.string().min(1),
  MICROSOFT_CLIENT_SECRET: z.string().min(1),
  MAIL_SENDER: z.email(),
  /** Friendly From name shown in the inbox, e.g. "Greenery Support Team" */
  MAIL_SENDER_NAME: z.string().trim().min(1).max(120).default('Support'),
  OBSERVE_APP_KEY: z.string().optional(),
  OBSERVE_APP_SECRET: z.string().optional(),
  THROTTLE_TTL_MS: z.coerce.number().int().positive().default(60_000),
  THROTTLE_LIMIT: z.coerce.number().int().positive().default(5),
  /** Support tickets older than this many days are purged daily. */
  SUPPORT_TICKET_RETENTION_DAYS: z.coerce
    .number()
    .int()
    .positive()
    .default(365),
});

export type Env = z.infer<typeof envSchema>;
