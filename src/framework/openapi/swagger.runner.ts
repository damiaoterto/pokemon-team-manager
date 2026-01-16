import { INestApplication, Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export function swaggerRunner(app: INestApplication): void {
  const logger = new Logger('Swagger');

  const config = new DocumentBuilder()
    .setTitle('Pokemon Team Manager')
    .setDescription('Team manager')
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  logger.log('Swagger initialized');
}
