import { Trainer } from '../../domain/entities/trainer.entity';
import { TrainerSchema } from './trainer.schema';

export class TrainerMapper {
  static toDomain(raw: TrainerSchema): Trainer {
    return Trainer.create({
      id: raw.id,
      name: raw.name,
      age: raw.age,
      address: raw.address,
      cep: raw.cep,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
      deletedAt: raw.deletedAt,
    });
  }

  static toPersistence(domain: Trainer): TrainerSchema {
    const schema = new TrainerSchema();

    schema.id = domain.id!;
    schema.name = domain.name;
    schema.age = domain.age;
    schema.address = domain.address;
    schema.cep = domain.cep;

    schema.createdAt = domain.createdAt!;

    return schema;
  }
}
