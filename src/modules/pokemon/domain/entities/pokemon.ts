import { BaseEntity } from '@/shared/entities/base.entity';
import { randomUUID } from 'node:crypto';

export class Pokemon extends BaseEntity {
  externalId: number;
  name: string;
  types: string[];
  stripeUrl: string;
  lastSync?: Date;

  static create(props: Pokemon): Pokemon {
    const data = new Pokemon();

    data.id = props.id ?? randomUUID().toString();
    data.name = props.name;
    data.types = props.types;
    data.stripeUrl = props.stripeUrl;
    data.lastSync = props.lastSync;

    return data;
  }
}
