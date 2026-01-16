import { TrainerSchema } from '@/modules/trainer/infrastructure/persistence/trainer.schema';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('teams')
export class TeamSchema {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  trainerId: string;

  @ManyToOne(() => TrainerSchema, (trainer) => trainer.teams)
  @JoinColumn({ name: 'trainerId' })
  trainer: TrainerSchema;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
