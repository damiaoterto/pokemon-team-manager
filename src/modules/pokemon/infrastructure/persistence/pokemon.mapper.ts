import { Pokemon } from '../../domain/entities/pokemon.entity';
import { PokemonSchema } from './pokemon.schema';

export class PokemonMapper {
  static toDomain(raw: PokemonSchema): Pokemon {
    return Pokemon.create({
      id: raw.id,
      name: raw.name,
      slug: raw.slug,
      types: raw.types,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
      deletedAt: raw.deletedAt,
    });
  }

  static toPersistence(domain: Pokemon): PokemonSchema {
    const schema = new PokemonSchema();

    schema.id = domain.id!;
    schema.name = domain.name;
    schema.slug = domain.slug;
    schema.types = domain.types;

    schema.createdAt = domain.createdAt!;

    return schema;
  }
}
