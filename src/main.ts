import { ValidationPipe, VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Response } from 'express';
import { AppModule } from './app.module';
import { GlobalResponseInterceptor } from './common/interceptors/global-response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
    }),
  );
  app.useGlobalInterceptors(new GlobalResponseInterceptor());
  app.enableVersioning({
    prefix: 'v',
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  // swagger
  const config = new DocumentBuilder()
    .setTitle('API AI Education')
    .setDescription('The API Document For AI Education')
    .addBearerAuth()
    .setVersion('1.0')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory);

  app.getHttpAdapter().get('/docs-json', (_, res: Response) => {
    res.json(documentFactory);
  });

  const port = process.env.PORT ?? 3000;
  await app.listen(port, () => {
    console.log('Server is running with port: ', port);
  });
}
bootstrap().catch((err) => {
  console.error('Error starting application:', err);
  process.exit(1);
});
