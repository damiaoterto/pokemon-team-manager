import { BaseRepository } from '@/shared/interfaces/base-repository.interface';
import { Team } from '../entities/team.entity';

export abstract class TeamRepository implements BaseRepository<Team> {
  abstract findById(id: string): Promise<Team | null>;
  abstract findAll(): Promise<Team[]>;
  abstract save(data: Team): Promise<void>;
  abstract update(id: string, data: Partial<Team>): Promise<void>;
  abstract delete(id: string): Promise<void>;
  abstract countByTrainerId(trainerId: string): Promise<number>;
}
