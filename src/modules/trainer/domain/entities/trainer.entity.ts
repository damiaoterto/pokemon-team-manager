import { BaseEntity } from '@/shared/entities/base.entity';
import { randomUUID } from 'node:crypto';

export class Trainer extends BaseEntity {
  name: string;
  age: number;
  cep: string;
  address: string;

  static create(props: Trainer): Trainer {
    const data = new Trainer();

    data.id = props.id ?? randomUUID().toString();
    data.name = props.name;
    data.age = props.age;
    data.cep = props.cep;
    data.address = props.address;

    data.createdAt = props.createdAt ?? new Date();
    data.updatedAt = props.updatedAt ?? null;
    data.deletedAt = props.deletedAt ?? null;

    return data;
  }

  isActive(): boolean {
    return !this.deletedAt;
  }
}
