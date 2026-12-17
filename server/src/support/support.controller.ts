import { Body, Controller, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { SupportService } from './support.service.js';
import {
  createSupportTicketSchema,
  type CreateSupportTicket,
} from './support.schemas.js';

@ApiTags('support')
@Controller('support')
export class SupportController {
  constructor(private readonly support: SupportService) {}

  @Post('tickets')
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @ApiOperation({
    summary:
      'Create a support ticket, notify the team, and email a confirmation to the visitor',
  })
  @ApiCreatedResponse({
    description: 'Ticket stored; team and visitor emails attempted',
  })
  create(
    @Body({ schema: createSupportTicketSchema }) body: CreateSupportTicket,
  ) {
    return this.support.createTicket(body);
  }
}
