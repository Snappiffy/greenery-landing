import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { GraphMailService } from './graph-mail.service.js';
import { sendMailSchema, type SendMail } from './mail.schemas.js';

@ApiTags('mail')
@Controller('mail')
export class MailController {
  constructor(private readonly mail: GraphMailService) {}

  @Post('send')
  @HttpCode(200)
  @Throttle({ default: { limit: 3, ttl: 60_000 } })
  @ApiOperation({ summary: 'Send a plain-text email via Microsoft Graph' })
  @ApiOkResponse({ description: 'Message accepted by Microsoft Graph' })
  send(@Body({ schema: sendMailSchema }) body: SendMail) {
    return this.mail.send(body);
  }
}
