import { TeamPokemon } from '../../domain/entities/team-pokemon.entity';
import { TeamPokemonSchema } from './team-pokemon.schema';
import { PokemonMapper } from '@/modules/pokemon/infrastructure/persistence/pokemon.mapper';

export class TeamPokemonMapper {
  static toDomain(raw: TeamPokemonSchema): TeamPokemon {
    return TeamPokemon.create({
      id: raw.id,
      teamId: raw.teamId,
      pokemonId: raw.pokemonId,
      pokemon: raw.pokemons ? PokemonMapper.toDomain(raw.pokemons) : undefined,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    });
  }

  static toPersistence(domain: TeamPokemon): TeamPokemonSchema {
    const schema = new TeamPokemonSchema();
    schema.id = domain.id!;
    schema.teamId = domain.teamId;
    schema.pokemonId = domain.pokemonId;
    schema.createdAt = domain.createdAt!;
    return schema;
  }
}
