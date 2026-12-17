import { INestApplication, StandardSchemaValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    process.env.DATABASE_FILE ??= 'data/support-e2e.db';
    process.env.CORS_ORIGIN ??= 'http://localhost:5173';
    process.env.SUPPORT_TEAM_EMAIL ??= 'dev-team@example.com';
    process.env.MICROSOFT_TENANT_ID ??= 'test-tenant-id';
    process.env.MICROSOFT_CLIENT_ID ??= 'test-client-id';
    process.env.MICROSOFT_CLIENT_SECRET ??= 'test-client-secret';
    process.env.MAIL_SENDER ??= 'noreply@example.com';

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new StandardSchemaValidationPipe());
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  afterEach(async () => {
    await app.close();
  });
});
