import { Team } from '../../domain/entities/team.entity';
import { TeamSchema } from './team.schema';
import { TrainerMapper } from '@/modules/trainer/infrastructure/persistence/trainer.mapper';
import { TeamPokemonMapper } from './team-pokemon.mapper';

export class TeamMapper {
  static toDomain(raw: TeamSchema): Team {
    return Team.create({
      id: raw.id,
      name: raw.name,
      trainerId: raw.trainerId,
      trainer: raw.trainer ? TrainerMapper.toDomain(raw.trainer) : undefined,
      teamPokemons: raw.teamPokemons
        ? raw.teamPokemons.map((raw) => TeamPokemonMapper.toDomain(raw))
        : [],
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    });
  }

  static toPersistence(domain: Team): TeamSchema {
    const schema = new TeamSchema();
    schema.id = domain.id!;
    schema.name = domain.name;
    schema.trainerId = domain.trainerId;
    schema.createdAt = domain.createdAt!;

    // Note: Relations are usually handled by saving related entities separately or cascading
    // But for mapping to persistence strictly for the Team table, this is usually sufficient.
    // However, if we save Team with TeamPokemons, TypeORM cascade might need them.
    // Let's set them if they exist.
    if (domain.teamPokemons) {
      schema.teamPokemons = domain.teamPokemons.map((raw) =>
        TeamPokemonMapper.toPersistence(raw),
      );
    }

    return schema;
  }
}
