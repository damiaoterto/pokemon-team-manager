import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Team } from '../../domain/entities/team.entity';
import { TeamRepository } from '../../domain/repositories/team.repository';
import { TeamSchema } from '../persistence/team.schema';
import { TeamMapper } from '../persistence/team.mapper';

@Injectable()
export class TypeOrmTeamRepository implements TeamRepository {
  constructor(
    @InjectRepository(TeamSchema)
    private readonly typeOrmRepo: Repository<TeamSchema>,
  ) {}

  async findAll(): Promise<Team[]> {
    const raws = await this.typeOrmRepo.find({
      relations: {
        teamPokemons: {
          pokemon: true,
        },
        trainer: true,
      },
    });
    return raws.map((raw) => TeamMapper.toDomain(raw));
  }

  async findById(id: string): Promise<Team | null> {
    const raw = await this.typeOrmRepo.findOne({
      where: { id },
      relations: {
        teamPokemons: {
          pokemon: true,
        },
        trainer: true,
      },
    });
    if (!raw) return null;
    return TeamMapper.toDomain(raw);
  }

  async save(data: Team): Promise<void> {
    const schema = TeamMapper.toPersistence(data);
    await this.typeOrmRepo.save(schema);
  }

  async update(id: string, data: Partial<Team>): Promise<void> {
    await this.typeOrmRepo.update(id, data as any);
  }

  async delete(id: string): Promise<void> {
    await this.typeOrmRepo.delete(id);
  }

  async countByTrainerId(trainerId: string): Promise<number> {
    return this.typeOrmRepo.count({
      where: {
        trainer: { id: trainerId },
      },
    });
  }
}
