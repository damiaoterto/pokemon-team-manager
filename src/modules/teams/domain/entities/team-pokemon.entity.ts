import { BaseEntity } from '@/shared/entities/base.entity';
import { randomUUID } from 'node:crypto';
import { Team } from './team.entity';
import { Pokemon } from '@/modules/pokemon/domain/entities/pokemon.entity';

export class TeamPokemon extends BaseEntity {
  teamId: string;
  pokemonId: string;
  team: Team;
  pokemon: Pokemon;

  static create(props: Partial<TeamPokemon>): TeamPokemon {
    const entity = new TeamPokemon();

    entity.id = props.id ?? randomUUID();
    entity.teamId = props.teamId!;
    entity.pokemonId = props.pokemonId!;
    entity.team = props.team!;
    entity.pokemon = props.pokemon!;

    entity.createdAt = props.createdAt ?? new Date();
    entity.updatedAt = props.updatedAt ?? null;
    entity.deletedAt = props.deletedAt ?? null;

    return entity;
  }
}
