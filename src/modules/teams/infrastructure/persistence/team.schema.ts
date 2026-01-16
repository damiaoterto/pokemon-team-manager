import { TrainerSchema } from '@/modules/trainer/infrastructure/persistence/trainer.schema';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  DeleteDateColumn,
} from 'typeorm';
import { TeamPokemonSchema } from './team-pokemon.schema';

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

  @OneToMany(() => TeamPokemonSchema, (teamPokemon) => teamPokemon.team, {
    cascade: true,
  })
  teamPokemons: TeamPokemonSchema[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
