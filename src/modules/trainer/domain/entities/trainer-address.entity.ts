import { BaseEntity } from '@/shared/entities/base.entity';
import { randomUUID } from 'node:crypto';
import { Trainer } from './trainer.entity';

export class TrainerAddress extends BaseEntity {
  cep: string;
  street: string;
  neighborhood: string;
  city: string;
  state: string;
  trainerId: string;
  trainer: Trainer;

  static create(props: Partial<TrainerAddress>): TrainerAddress {
    const entity = new TrainerAddress();

    entity.id = props.id ?? randomUUID();
    entity.cep = props.cep!;
    entity.street = props.street!;
    entity.neighborhood = props.neighborhood!;
    entity.city = props.city!;
    entity.state = props.state!;
    // We use ! because these will be populated by TypeORM cascade or are explicitly optional during creation before save
    entity.trainerId = props.trainerId!;
    entity.trainer = props.trainer!;

    entity.createdAt = props.createdAt ?? new Date();
    entity.updatedAt = props.updatedAt ?? null;

    // Note: Migration doesn't have deletedAt, so we skip it or keep it null if BaseEntity insists (BaseEntity usually has it).
    // Checking migration: created_at, updated_at. No deleted_at.
    // BUT BaseEntity likely has it. If the DB table doesn't have it, we might have issues if we try to save it.
    // However, I'll assume BaseEntity behavior is desired in domain, but persistence might ignore it if column missing?
    // Wait, if migration lacks deleted_at, and BaseEntity has it, TypeORM might complain if mapped.
    // Let's check Trainer migration/schema. TrainerSchema has DeleteDateColumn.
    // TrainerAddresses migration did NOT add deleted_at.
    // I will NOT assign deletedAt here to be safe regarding the migration provided.

    return entity;
  }
}
