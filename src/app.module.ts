import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import databaseConfig from '@/config/database.config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmAsyncConf } from '@/config/typeorm.config';
import { TrainerModule } from '@/modules/trainer/trainer.module';
import { RedisModule } from '@/framework/database/redis/redis.module';
import { PokemonModule } from './modules/pokemon/pokemon.module';
import { TeamsModule } from './modules/teams/teams.module';
import pokeApiConfig from './config/poke-api.config';
import viacepConfig from './config/viacep.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [databaseConfig, pokeApiConfig, viacepConfig],
    }),
    TypeOrmModule.forRootAsync(typeOrmAsyncConf),
    RedisModule.forRoot(),
    PokemonModule,
    TrainerModule,
    TeamsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
