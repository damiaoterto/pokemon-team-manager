import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrainerSchema } from './infrastructure/persistence/trainer.schema';
import { TrainerRepository } from './domain/repositories/trainer.repository';
import { TypeOrmTrainerRepository } from './infrastructure/repositories/typeorm-trainer.repository';
import { HttpModule } from '@nestjs/axios';
import { AddressProvider } from './domain/interfaces/address-provider.interface';
import { ViaCepAdapter } from './infrastructure/adapters/via-cep.adapter';
import { TrainerService } from './application/services/trainer.service';
import { TeamsModule } from '../teams/teams.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule,
    HttpModule,
    TypeOrmModule.forFeature([TrainerSchema]),
    forwardRef(() => TeamsModule),
  ],
  providers: [
    { provide: TrainerRepository, useClass: TypeOrmTrainerRepository },
    { provide: AddressProvider, useClass: ViaCepAdapter },
    TrainerService,
  ],
  exports: [TrainerRepository, TrainerService],
})
export class TrainerModule {}
