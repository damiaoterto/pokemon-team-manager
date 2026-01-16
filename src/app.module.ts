import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import databaseConfig from '@/config/database.config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmAsyncConf } from './config/typeorm.config';

@Module({
  imports: [
    ConfigModule.forRoot({ load: [databaseConfig] }),
    TypeOrmModule.forRootAsync(typeOrmAsyncConf),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
