import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pokemon } from '../../domain/entities/pokemon.entity';
import { PokemonRepository } from '../../domain/repositories/pokemon.repository';
import { PokemonSchema } from '../persistence/pokemon.schema';
import { PokemonMapper } from '../persistence/pokemon.mapper';

@Injectable()
export class TypeOrmPokemonRepository implements PokemonRepository {
  constructor(
    @InjectRepository(PokemonSchema)
    private readonly typeOrmRepo: Repository<PokemonSchema>,
  ) {}

  async findAll(): Promise<Pokemon[]> {
    const raws = await this.typeOrmRepo.find();
    return raws.map((raw) => PokemonMapper.toDomain(raw));
  }

  async findByName(name: string): Promise<Pokemon | null> {
    const raw = await this.typeOrmRepo.findOne({ where: { name } });
    if (!raw) return null;
    return PokemonMapper.toDomain(raw);
  }

  async findById(id: string): Promise<Pokemon | null> {
    const raw = await this.typeOrmRepo.findOne({ where: { id } });
    if (!raw) return null;
    return PokemonMapper.toDomain(raw);
  }

  async save(data: Pokemon): Promise<void> {
    const schema = PokemonMapper.toPersistence(data);
    await this.typeOrmRepo.save(schema);
  }

  async update(id: string, data: Partial<Pokemon>): Promise<void> {
    await this.typeOrmRepo.update(id, data as any);
  }

  async delete(id: string): Promise<void> {
    await this.typeOrmRepo.delete(id);
  }
}
