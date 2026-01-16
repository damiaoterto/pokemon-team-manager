import { TrainerAddress } from '../../domain/entities/trainer-address.entity';
import { TrainerAddressSchema } from './trainer-address.schema';
import { TrainerMapper } from './trainer.mapper';

export class TrainerAddressMapper {
  static toDomain(raw: TrainerAddressSchema): TrainerAddress {
    return TrainerAddress.create({
      id: raw.id,
      cep: raw.cep,
      street: raw.street,
      neighborhood: raw.neighborhood,
      city: raw.city,
      state: raw.state,
      trainerId: raw.trainerId,
      trainer: raw.trainer ? TrainerMapper.toDomain(raw.trainer) : undefined,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    });
  }

  static toPersistence(domain: TrainerAddress): TrainerAddressSchema {
    const schema = new TrainerAddressSchema();
    schema.id = domain.id!;
    schema.cep = domain.cep;
    schema.street = domain.street;
    schema.neighborhood = domain.neighborhood;
    schema.city = domain.city;
    schema.state = domain.state;
    schema.trainerId = domain.trainerId;
    schema.createdAt = domain.createdAt!;
    return schema;
  }
}
