import { Trainer } from '../../domain/entities/trainer.entity';
import { TrainerSchema } from './trainer.schema';
import { TrainerAddressMapper } from './trainer-address.mapper';

export class TrainerMapper {
  static toDomain(raw: TrainerSchema): Trainer {
    return Trainer.create({
      id: raw.id,
      name: raw.name,
      age: raw.age,

      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
      deletedAt: raw.deletedAt,
      trainerAddress: raw.trainerAddress
        ? TrainerAddressMapper.toDomain(raw.trainerAddress)
        : undefined, // Type mismatch fix: Trainer entity needs to accept undefined or we cast it. But better to make entity optional.
    });
  }

  static toPersistence(domain: Trainer): TrainerSchema {
    const schema = new TrainerSchema();

    schema.id = domain.id!;
    schema.name = domain.name;
    schema.age = domain.age;

    if (domain.trainerAddress) {
      schema.trainerAddress = TrainerAddressMapper.toPersistence(
        domain.trainerAddress,
      );
    }

    schema.createdAt = domain.createdAt!;

    return schema;
  }
}
