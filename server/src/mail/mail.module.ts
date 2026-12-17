import { Module } from '@nestjs/common';
import { GraphMailService } from './graph-mail.service.js';
import { MailController } from './mail.controller.js';

@Module({
  controllers: [MailController],
  providers: [GraphMailService],
  exports: [GraphMailService],
})
export class MailModule {}
