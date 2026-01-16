import { Pokemon } from '../../domain/entities/pokemon.entity';
import { PokemonSchema } from './pokemon.schema';

export class PokemonMapper {
  static toDomain(raw: PokemonSchema): Pokemon {
    return Pokemon.create({
      id: raw.id,
      name: raw.name,
      externalId: raw.externalId,
      slug: raw.slug,
      types: raw.types,
      spriteUrl: raw.spriteUrl,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
      deletedAt: raw.deletedAt,
    });
  }

  static toPersistence(domain: Pokemon): PokemonSchema {
    const schema = new PokemonSchema();

    schema.id = domain.id!;
    schema.name = domain.name;
    schema.externalId = domain.externalId;
    schema.slug = domain.slug!;
    schema.types = domain.types;
    schema.spriteUrl = domain.spriteUrl;

    schema.createdAt = domain.createdAt!;

    return schema;
  }
}
