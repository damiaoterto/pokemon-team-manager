import { BaseEntity } from '@/shared/entities/base.entity';
import { randomUUID } from 'node:crypto';
import { TrainerAddress } from './trainer-address.entity';

export class Trainer extends BaseEntity {
  name: string;
  age: number;

  trainerAddress?: TrainerAddress;

  static create(props: Trainer): Trainer {
    const data = new Trainer();

    data.id = props.id ?? randomUUID().toString();
    data.name = props.name;
    data.age = props.age;

    // Note: Assuming we might want to initialize addresses if provided, though typically empty on create
    data.trainerAddress = props.trainerAddress;

    data.createdAt = props.createdAt ?? new Date();
    data.updatedAt = props.updatedAt ?? null;
    data.deletedAt = props.deletedAt ?? null;

    return data;
  }
}
