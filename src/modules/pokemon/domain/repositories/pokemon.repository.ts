import { BaseRepository } from '@/shared/interfaces/base-repository.interface';
import { Pokemon } from '../entities/pokemon.entity';

export abstract class PokemonRepository implements BaseRepository<Pokemon> {
  abstract findById(id: string): Promise<Pokemon | null>;
  abstract findByName(name: string): Promise<Pokemon | null>;
  abstract findAll(): Promise<Pokemon[]>;
  abstract save(data: Pokemon): Promise<void>;
  abstract update(id: string, data: Partial<Pokemon>): Promise<void>;
  abstract delete(id: string): Promise<void>;
}
