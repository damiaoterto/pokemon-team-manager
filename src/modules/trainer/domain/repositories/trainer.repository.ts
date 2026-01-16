import { BaseRepository } from '@/shared/interfaces/base-repository.interface';
import { Trainer } from '../entities/trainer.entity';

export abstract class TrainerRepository implements BaseRepository<Trainer> {
  abstract findById(id: string): Promise<Trainer>;
  abstract findAll(): Promise<Trainer[]>;
}
