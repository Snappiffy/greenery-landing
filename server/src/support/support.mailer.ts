import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Env } from '../config/env.schema.js';
import type { SupportTicket } from '../db/schema.js';
import { GraphMailService } from '../mail/graph-mail.service.js';
import {
  teamTicketHtml,
  teamTicketPlain,
  visitorConfirmHtml,
  visitorConfirmPlain,
} from './support-email.templates.js';

export const SUPPORT_MAILER = Symbol('SUPPORT_MAILER');

export interface SupportMailer {
  notify(ticket: SupportTicket): Promise<void>;
}

@Injectable()
export class SupportMailerService implements SupportMailer {
  constructor(
    private readonly config: ConfigService<Env, true>,
    private readonly mail: GraphMailService,
  ) {}

  async notify(ticket: SupportTicket): Promise<void> {
    await this.notifyTeam(ticket);
    await this.confirmVisitor(ticket);
  }

  private async notifyTeam(ticket: SupportTicket): Promise<void> {
    const teamEmail = this.config.get('SUPPORT_TEAM_EMAIL', { infer: true });

    await this.mail.send({
      to: teamEmail,
      replyTo: ticket.email,
      subject: `[Support #${ticket.id}] ${ticket.subject}`,
      body: teamTicketPlain(ticket),
      html: teamTicketHtml(ticket),
    });
  }

  private async confirmVisitor(ticket: SupportTicket): Promise<void> {
    await this.mail.send({
      to: ticket.email,
      subject: `We received your support request #${ticket.id}`,
      body: visitorConfirmPlain(ticket),
      html: visitorConfirmHtml(ticket),
    });
  }
}
