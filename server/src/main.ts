import { StandardSchemaValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule, ObserveInstrument } from './app.module.js';
import type { Env } from './config/env.schema.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  const config = app.get(ConfigService<Env, true>);
  app.enableCors({
    origin: config.get('CORS_ORIGIN', { infer: true }),
  });
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  app.enableShutdownHooks();

  const openApi = new DocumentBuilder()
    .setTitle('Greenery Landing API')
    .setDescription(
      'Support tickets and mail endpoints for the Greenery landing workspace.',
    )
    .setVersion('1.0')
    .build();

  const documentFactory = () => {
    const document = SwaggerModule.createDocument(app, openApi);
    document.paths['/docs-json'] = {
      get: {
        summary: 'This OpenAPI document',
        responses: { '200': { description: 'The document' } },
      },
    };
    return document;
  };
  SwaggerModule.setup('docs', app, documentFactory);

  await app.listen(config.get('PORT', { infer: true }));
}
await bootstrap();
