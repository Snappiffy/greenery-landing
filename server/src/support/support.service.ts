import { Inject, Injectable, Logger } from '@nestjs/common';
import { SUPPORT_MAILER, type SupportMailer } from './support.mailer.js';
import { SupportRepository } from './support.repository.js';
import type { CreateSupportTicket } from './support.schemas.js';

@Injectable()
export class SupportService {
  private readonly logger = new Logger(SupportService.name);

  constructor(
    private readonly tickets: SupportRepository,
    @Inject(SUPPORT_MAILER) private readonly mailer: SupportMailer,
  ) {}

  async createTicket(input: CreateSupportTicket) {
    const ticket = await this.tickets.create(input);

    try {
      await this.mailer.notify(ticket);
      await this.tickets.markEmailNotified(ticket.id);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown email error';
      this.logger.error(
        `Failed to send support emails for ticket #${ticket.id}: ${message}`,
      );
      await this.tickets.markEmailError(ticket.id, message);
    }

    return { id: ticket.id };
  }
}
