import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import databaseConfig from '@/config/database.config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmAsyncConf } from './config/typeorm.config';
import { TrainerModule } from './modules/trainer/trainer.module';

@Module({
  imports: [
    ConfigModule.forRoot({ load: [databaseConfig] }),
    TypeOrmModule.forRootAsync(typeOrmAsyncConf),
    TrainerModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
