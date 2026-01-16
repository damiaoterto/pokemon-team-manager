import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { TrainerSchema } from './trainer.schema';

@Entity('trainer_addresses')
export class TrainerAddressSchema {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  trainerId: string;

  @Column({ length: 12 })
  cep: string;

  @Column({ length: 120 })
  street: string;

  @Column({ length: 120 })
  neighborhood: string;

  @Column({ length: 120 })
  city: string;

  @Column({ length: 120 })
  state: string;

  @OneToOne(() => TrainerSchema, (trainer) => trainer.trainerAddress)
  @JoinColumn({ name: 'trainerId' })
  trainer: TrainerSchema;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
