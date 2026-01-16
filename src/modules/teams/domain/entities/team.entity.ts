import { BaseEntity } from '@/shared/entities/base.entity';
import { randomUUID } from 'node:crypto';
import { Trainer } from '@/modules/trainer/domain/entities/trainer.entity';
import { TeamPokemon } from './team-pokemon.entity';

export class Team extends BaseEntity {
  name: string;
  trainerId: string;
  trainer: Trainer;
  teamPokemons: TeamPokemon[];

  static create(props: Partial<Team>): Team {
    const entity = new Team();

    entity.id = props.id ?? randomUUID();
    entity.name = props.name!;
    entity.trainerId = props.trainerId!;
    entity.trainer = props.trainer!;
    entity.teamPokemons = props.teamPokemons ?? [];

    entity.createdAt = props.createdAt ?? new Date();
    entity.updatedAt = props.updatedAt ?? null;
    entity.deletedAt = props.deletedAt ?? null;

    return entity;
  }
}
