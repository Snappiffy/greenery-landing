import { Test } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SUPPORT_MAILER } from './support.mailer.js';
import { SupportRepository } from './support.repository.js';
import { SupportService } from './support.service.js';

describe('SupportService', () => {
  const input = {
    name: 'Jane Smith',
    email: 'jane@example.com',
    country: 'US' as const,
    phone: '4073639151',
    subject: 'Need help',
    message: 'Please call me back.',
  };

  const ticket = {
    id: 42,
    ...input,
    createdAt: new Date('2026-04-17T12:00:00.000Z'),
    emailNotifiedAt: null,
    emailError: null,
  };

  let service: SupportService;
  let repository: {
    create: ReturnType<typeof vi.fn>;
    markEmailNotified: ReturnType<typeof vi.fn>;
    markEmailError: ReturnType<typeof vi.fn>;
  };
  let notify: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    repository = {
      create: vi.fn().mockResolvedValue(ticket),
      markEmailNotified: vi.fn().mockResolvedValue(undefined),
      markEmailError: vi.fn().mockResolvedValue(undefined),
    };
    notify = vi.fn().mockResolvedValue(undefined);

    const moduleRef = await Test.createTestingModule({
      providers: [
        SupportService,
        { provide: SupportRepository, useValue: repository },
        { provide: SUPPORT_MAILER, useValue: { notify } },
      ],
    }).compile();

    service = moduleRef.get(SupportService);
  });

  it('creates a ticket and sends team + visitor emails', async () => {
    await expect(service.createTicket(input)).resolves.toEqual({ id: 42 });

    expect(repository.create).toHaveBeenCalledWith(input);
    expect(notify).toHaveBeenCalledWith(ticket);
    expect(repository.markEmailNotified).toHaveBeenCalledWith(42);
    expect(repository.markEmailError).not.toHaveBeenCalled();
  });

  it('still returns the ticket id when email notification fails', async () => {
    notify.mockRejectedValue(new Error('mail down'));

    await expect(service.createTicket(input)).resolves.toEqual({ id: 42 });

    expect(repository.markEmailNotified).not.toHaveBeenCalled();
    expect(repository.markEmailError).toHaveBeenCalledWith(42, 'mail down');
  });
});
