import { NestFactory } from '@nestjs/core';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { RestResponse } from '@/shared/interceptors/rest-response';
import { AppModule } from './app.module';
import { swaggerRunner } from './framework/openapi/swagger.runner';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();
  app.enableVersioning({
    type: VersioningType.URI,
  });
  app.enableShutdownHooks();

  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalInterceptors(new RestResponse());

  swaggerRunner(app);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
