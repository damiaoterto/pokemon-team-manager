import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HttpModule } from '@nestjs/axios';
import { PokemonSchema } from './infrastructure/persistence/pokemon.schema';
import { PokemonRepository } from './domain/repositories/pokemon.repository';
import { TypeOrmPokemonRepository } from './infrastructure/repositories/typeorm-pokemon.repository';
import { PokemonController } from './presentation/http/v1/pokemon.controller';
import { ConfigModule } from '@nestjs/config';
import { PokemonProvider } from './interfaces/pokemon-provider.interface';
import { PokeApiAdapter } from './infrastructure/adapters/poke-api.adapter';
import { PokemonService } from './application/services/pokemon.service';

@Module({
  imports: [
    HttpModule,
    ConfigModule,
    TypeOrmModule.forFeature([PokemonSchema]),
  ],
  providers: [
    { provide: PokemonRepository, useClass: TypeOrmPokemonRepository },
    { provide: PokemonProvider, useClass: PokeApiAdapter },
    PokemonService,
  ],
  controllers: [PokemonController],
  exports: [PokemonRepository],
})
export class PokemonModule {}
