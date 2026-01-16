import { BaseRepository } from '@/shared/interfaces/base-repository.interface';
import { Trainer } from '../entities/trainer.entity';

export abstract class TrainerRepository implements BaseRepository<Trainer> {
  abstract findById(id: string): Promise<Trainer | null>;
  abstract findAll(): Promise<Trainer[]>;
  abstract save(data: Trainer): Promise<void>;
  abstract update(id: string, data: Partial<Trainer>): Promise<void>;
  abstract delete(id: string): Promise<void>;
}
