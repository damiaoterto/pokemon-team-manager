import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModuleAsyncOptions } from '@nestjs/typeorm';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';
import { TYPEORM_DEFAULT_ENTITIES_DIR } from '@/shared/constants';

export const typeOrmAsyncConf: TypeOrmModuleAsyncOptions = {
  imports: [ConfigModule],
  useFactory: (config: ConfigService) => ({
    type: 'postgres',
    host: config.get<string>('database.host'),
    port: config.get<number>('database.port'),
    username: config.get<string>('database.username'),
    password: config.get<string>('database.password'),
    database: config.get<string>('database.database'),
    entities: [TYPEORM_DEFAULT_ENTITIES_DIR],
    namingStrategy: new SnakeNamingStrategy(),
  }),
  inject: [ConfigService],
};
