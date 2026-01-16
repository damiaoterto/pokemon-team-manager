import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TeamSchema } from './infrastructure/persistence/team.schema';
import { TeamPokemonSchema } from './infrastructure/persistence/team-pokemon.schema';
import { TeamRepository } from './domain/repositories/team.repository';
import { TypeOrmTeamRepository } from './infrastructure/repositories/typeorm-team.repository';

@Module({
  imports: [TypeOrmModule.forFeature([TeamSchema, TeamPokemonSchema])],
  providers: [{ provide: TeamRepository, useClass: TypeOrmTeamRepository }],
  exports: [TeamRepository],
})
export class TeamsModule {}
