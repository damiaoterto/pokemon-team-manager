import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrainerSchema } from './infrastructure/persistence/trainer.schema';
import { TrainerRepository } from './domain/repositories/trainer.repository';
import { TypeOrmTrainerRepository } from './infrastructure/repositories/typeorm-trainer.repository';

@Module({
  imports: [TypeOrmModule.forFeature([TrainerSchema])],
  providers: [
    { provide: TrainerRepository, useClass: TypeOrmTrainerRepository },
  ],
  exports: [TrainerRepository],
})
export class TrainerModule {}
