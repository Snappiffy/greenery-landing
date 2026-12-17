import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cron, CronExpression } from '@nestjs/schedule';
import type { Env } from '../config/env.schema.js';
import { SupportRepository } from './support.repository.js';

@Injectable()
export class SupportRetentionService {
  private readonly logger = new Logger(SupportRetentionService.name);

  constructor(
    private readonly tickets: SupportRepository,
    private readonly config: ConfigService<Env, true>,
  ) {}

  /** Daily purge of tickets older than SUPPORT_TICKET_RETENTION_DAYS. */
  @Cron(CronExpression.EVERY_DAY_AT_3AM)
  async purgeExpiredTickets() {
    const retentionDays = this.config.get('SUPPORT_TICKET_RETENTION_DAYS', {
      infer: true,
    });
    const cutoff = new Date(
      Date.now() - retentionDays * 24 * 60 * 60 * 1000,
    );
    const deleted = await this.tickets.deleteOlderThan(cutoff);
    if (deleted > 0) {
      this.logger.log(
        `Purged ${deleted} support ticket(s) older than ${retentionDays} days`,
      );
    }
  }
}
