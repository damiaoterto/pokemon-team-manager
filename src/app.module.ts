import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import databaseConfig from '@/config/database.config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmAsyncConf } from '@/config/typeorm.config';
import { TrainerModule } from '@/modules/trainer/trainer.module';
import { RedisModule } from '@/framework/database/redis/redis.module';

@Module({
  imports: [
    ConfigModule.forRoot({ load: [databaseConfig] }),
    TypeOrmModule.forRootAsync(typeOrmAsyncConf),
    RedisModule.forRoot(),
    TrainerModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
