import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HttpModule } from '@nestjs/axios';
import { TeamSchema } from './infrastructure/persistence/team.schema';
import { TeamPokemonSchema } from './infrastructure/persistence/team-pokemon.schema';
import { TeamRepository } from './domain/repositories/team.repository';
import { TypeOrmTeamRepository } from './infrastructure/repositories/typeorm-team.repository';
import { TeamsController } from './presentation/http/v1/teams.controller';
import { TeamsService } from './application/services/teams.service';
import { TrainerModule } from '../trainer/trainer.module';
import { PokemonModule } from '../pokemon/pokemon.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule,
    HttpModule,
    TypeOrmModule.forFeature([TeamSchema, TeamPokemonSchema]),
    forwardRef(() => TrainerModule),
    PokemonModule,
  ],
  controllers: [TeamsController],
  providers: [
    { provide: TeamRepository, useClass: TypeOrmTeamRepository },
    TeamsService,
  ],
  exports: [TeamRepository, TeamsService],
})
export class TeamsModule {}
