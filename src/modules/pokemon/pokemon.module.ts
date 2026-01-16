import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PokemonSchema } from './infrastructure/persistence/pokemon.schema';
import { PokemonRepository } from './domain/repositories/pokemon.repository';
import { TypeOrmPokemonRepository } from './infrastructure/repositories/typeorm-pokemon.repository';

@Module({
  imports: [TypeOrmModule.forFeature([PokemonSchema])],
  providers: [
    { provide: PokemonRepository, useClass: TypeOrmPokemonRepository },
  ],
  exports: [PokemonRepository],
})
export class PokemonModule {}
