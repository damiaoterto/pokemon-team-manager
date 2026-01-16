import { BaseEntity } from '@/shared/entities/base.entity';
import { slugMaker } from '@/shared/utils/slug-maker';
import { randomUUID } from 'node:crypto';

export class Pokemon extends BaseEntity {
  name: string;
  slug: string;
  types: string[];

  static create(props: Pokemon): Pokemon {
    const data = new Pokemon();

    data.id = props.id ?? randomUUID().toString();
    data.name = props.name;
    data.slug = slugMaker(data.name);
    data.types = props.types;

    data.createdAt = props.createdAt ?? new Date();
    data.updatedAt = props.updatedAt ?? null;
    data.deletedAt = props.deletedAt ?? null;

    return data;
  }
}
