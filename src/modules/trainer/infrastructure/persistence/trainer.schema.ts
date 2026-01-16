import { TeamSchema } from '@/modules/teams/infrastructure/persistence/team.schema';
import { TrainerAddressSchema } from './trainer-address.schema';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'trainers' })
export class TrainerSchema {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  age: number;

  @OneToMany(() => TeamSchema, (team) => team.trainer)
  teams: TeamSchema[];

  @OneToOne(() => TrainerAddressSchema, (address) => address.trainer, {
    cascade: ['insert', 'update'],
  })
  trainerAddress: TrainerAddressSchema;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
