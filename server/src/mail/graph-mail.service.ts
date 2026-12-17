import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Env } from '../config/env.schema.js';
import { buildMimeMessage } from './mail.mime.js';
import type { SendMail } from './mail.schemas.js';

type TokenCache = { value: string; expiresAt: number };

@Injectable()
export class GraphMailService {
  private readonly logger = new Logger(GraphMailService.name);
  private token: TokenCache | undefined;
  private logo: Buffer | undefined;

  constructor(private readonly config: ConfigService<Env, true>) {}

  async send(input: SendMail): Promise<{ sent: true }> {
    const sender = this.config.get('MAIL_SENDER', { infer: true });
    const senderName = this.config.get('MAIL_SENDER_NAME', { infer: true });
    const accessToken = await this.accessToken();

    const mime = buildMimeMessage({
      fromEmail: sender,
      fromName: senderName,
      to: input.to,
      subject: input.subject,
      text: input.body,
      html: input.html,
      replyTo: input.replyTo,
      inlineImages: input.html
        ? [
            {
              cid: 'greenery-logo',
              contentType: 'image/png',
              data: this.logoBuffer(),
            },
          ]
        : undefined,
    });

    const response = await fetch(
      `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(sender)}/sendMail`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'text/plain',
        },
        body: Buffer.from(mime, 'utf8').toString('base64'),
      },
    );

    if (!response.ok) {
      const detail = await response.text();
      this.logger.error(`Graph sendMail failed (${response.status}): ${detail}`);
      throw new InternalServerErrorException('Could not send email');
    }

    return { sent: true };
  }

  private logoBuffer() {
    if (!this.logo) {
      this.logo = readFileSync(
        join(process.cwd(), 'assets', 'greenary-logo.png'),
      );
    }
    return this.logo;
  }

  private async accessToken() {
    if (this.token && this.token.expiresAt > Date.now() + 60_000) {
      return this.token.value;
    }

    const tenantId = this.config.get('MICROSOFT_TENANT_ID', { infer: true });
    const clientId = this.config.get('MICROSOFT_CLIENT_ID', { infer: true });
    const clientSecret = this.config.get('MICROSOFT_CLIENT_SECRET', {
      infer: true,
    });

    const response = await fetch(
      `https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/token`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          client_id: clientId,
          client_secret: clientSecret,
          scope: 'https://graph.microsoft.com/.default',
          grant_type: 'client_credentials',
        }),
      },
    );

    if (!response.ok) {
      const detail = await response.text();
      this.logger.error(`Graph token failed (${response.status}): ${detail}`);
      throw new InternalServerErrorException('Could not send email');
    }

    const payload = (await response.json()) as {
      access_token?: string;
      expires_in?: number;
    };
    if (!payload.access_token) {
      throw new InternalServerErrorException('Could not send email');
    }

    this.token = {
      value: payload.access_token,
      expiresAt: Date.now() + (payload.expires_in ?? 3600) * 1000,
    };
    return payload.access_token;
  }
}
