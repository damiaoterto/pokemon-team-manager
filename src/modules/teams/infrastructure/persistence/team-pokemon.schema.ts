import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
  DeleteDateColumn,
  CreateDateColumn,
} from 'typeorm';
import { PokemonSchema } from '@/modules/pokemon/infrastructure/persistence/pokemon.schema';
import { TeamSchema } from './team.schema';

@Entity('team_pokemons')
@Unique(['team', 'pokemon'])
export class TeamPokemonSchema {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  teamId: string;

  @Column()
  pokemonId: string;

  @ManyToOne(() => TeamSchema, (team) => team.teamPokemons)
  @JoinColumn({ name: 'teamId' })
  team: TeamSchema;

  @ManyToOne(() => PokemonSchema)
  @JoinColumn({ name: 'pokemonId' })
  pokemon: PokemonSchema;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
