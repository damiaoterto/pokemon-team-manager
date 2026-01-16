import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Trainer } from '../../domain/entities/trainer.entity';
import { TrainerRepository } from '../../domain/repositories/trainer.repository';
import { TrainerSchema } from '../persistence/trainer.schema';
import { TrainerMapper } from '../persistence/trainer.mapper';

@Injectable()
export class TypeOrmTrainerRepository implements TrainerRepository {
  constructor(
    @InjectRepository(TrainerSchema)
    private readonly typeOrmRepo: Repository<TrainerSchema>,
  ) {}

  async findAll(): Promise<Trainer[]> {
    const raws = await this.typeOrmRepo.find();
    return raws.map((raw) => TrainerMapper.toDomain(raw));
  }

  async findById(id: string): Promise<Trainer | null> {
    const raw = await this.typeOrmRepo.findOne({ where: { id } });
    if (!raw) return null;
    return TrainerMapper.toDomain(raw);
  }

  async save(data: Trainer): Promise<void> {
    const schema = TrainerMapper.toPersistence(data);
    await this.typeOrmRepo.save(schema);
  }

  async update(id: string, data: Partial<Trainer>): Promise<void> {
    await this.typeOrmRepo.update(id, data as any);
  }

  async delete(id: string): Promise<void> {
    await this.typeOrmRepo.delete(id);
  }
}
