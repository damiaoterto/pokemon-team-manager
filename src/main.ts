import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { RestResponse } from '@/shared/interceptors/rest-response';
import { ValidationPipe, VersioningType } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();
  app.enableVersioning({
    type: VersioningType.URI,
  });
  app.enableShutdownHooks();

  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalInterceptors(new RestResponse());

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
