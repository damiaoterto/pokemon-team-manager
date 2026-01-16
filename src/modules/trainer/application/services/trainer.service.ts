import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { TrainerRepository } from '../../domain/repositories/trainer.repository';
import { AddressProvider } from '../../domain/interfaces/address-provider.interface';
import { CreateTrainerDTO } from '../../presentation/http/dtos/create-trainer.dto';
import { Trainer } from '../../domain/entities/trainer.entity';
import { TrainerAddress } from '../../domain/entities/trainer-address.entity';

import { TeamRepository } from '@/modules/teams/domain/repositories/team.repository';

@Injectable()
export class TrainerService {
  constructor(
    private readonly trainerRepository: TrainerRepository,
    private readonly addressProvider: AddressProvider,
    private readonly teamRepository: TeamRepository,
  ) {}

  async create(data: CreateTrainerDTO): Promise<Trainer> {
    const addressData = await this.addressProvider.getAddress(data.cep);

    if (!addressData) {
      throw new BadRequestException('Invalid CEP provided');
    }

    const trainerAddress = TrainerAddress.create({
      cep: addressData.cep,
      street: addressData.street,
      neighborhood: addressData.neighborhood,
      city: addressData.city,
      state: addressData.state,
    });

    const trainer = Trainer.create({
      name: data.name,
      age: data.age,
      trainerAddress: trainerAddress,
    });

    await this.trainerRepository.save(trainer);

    return trainer;
  }

  async getById(id: string): Promise<Trainer> {
    const trainer = await this.trainerRepository.findById(id);
    if (!trainer) {
      throw new NotFoundException('Trainer not found');
    }
    return trainer;
  }

  async delete(id: string): Promise<void> {
    await this.getById(id);
    const activeTeamsCount = await this.teamRepository.countByTrainerId(id);

    if (activeTeamsCount > 0) {
      throw new BadRequestException(
        'Cannot delete trainer with active teams. Remove teams first.',
      );
    }

    await this.trainerRepository.delete(id);
  }
}
