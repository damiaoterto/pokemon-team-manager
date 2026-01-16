import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { RestResponse } from './common/interceptors/rest-response';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalInterceptors(new RestResponse());

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
