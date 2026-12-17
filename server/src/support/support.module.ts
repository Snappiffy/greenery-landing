import { Module } from '@nestjs/common';
import { MailModule } from '../mail/mail.module.js';
import { SUPPORT_MAILER, SupportMailerService } from './support.mailer.js';
import { SupportController } from './support.controller.js';
import { SupportRepository } from './support.repository.js';
import { SupportRetentionService } from './support.retention.js';
import { SupportService } from './support.service.js';

@Module({
  imports: [MailModule],
  controllers: [SupportController],
  providers: [
    SupportService,
    SupportRepository,
    SupportRetentionService,
    { provide: SUPPORT_MAILER, useClass: SupportMailerService },
  ],
})
export class SupportModule {}
