import { BaseEntity } from '@/shared/entities/base.entity';
import { randomUUID } from 'node:crypto';

export class Pokemon extends BaseEntity {
  name: string;
  type: string;

  static create(props: Pokemon): Pokemon {
    const data = new Pokemon();

    data.id = props.id ?? randomUUID().toString();
    data.name = props.name;
    data.type = props.type;

    data.createdAt = props.createdAt ?? new Date();
    data.updatedAt = props.updatedAt ?? null;
    data.deletedAt = props.deletedAt ?? null;

    return data;
  }
}
