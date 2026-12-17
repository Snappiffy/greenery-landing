import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq, lt } from 'drizzle-orm';
import type { Database } from '../db/database.js';
import { supportTickets } from '../db/schema.js';
import type { CreateSupportTicket } from './support.schemas.js';

@Injectable()
export class SupportRepository {
  constructor(@InjectDrizzle() private readonly db: Database) {}

  async create(input: CreateSupportTicket) {
    const [ticket] = await this.db
      .insert(supportTickets)
      .values({
        name: input.name,
        email: input.email,
        country: input.country,
        phone: input.phone,
        subject: input.subject,
        message: input.message,
      })
      .returning();

    return ticket;
  }

  async markEmailNotified(id: number) {
    await this.db
      .update(supportTickets)
      .set({ emailNotifiedAt: new Date(), emailError: null })
      .where(eq(supportTickets.id, id));
  }

  async markEmailError(id: number, error: string) {
    await this.db
      .update(supportTickets)
      .set({ emailError: error.slice(0, 2000) })
      .where(eq(supportTickets.id, id));
  }

  async deleteOlderThan(cutoff: Date) {
    const deleted = await this.db
      .delete(supportTickets)
      .where(lt(supportTickets.createdAt, cutoff))
      .returning({ id: supportTickets.id });
    return deleted.length;
  }
}
