import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { TrainerService } from '../../../application/services/trainer.service';
import { CreateTrainerDTO } from '../dtos/create-trainer.dto';
import { CacheInterceptor } from '@/shared/interceptors/cache.interceptor';
import { CacheKey } from '@/shared/decorators/cache-key.decorator';
import { CacheTTL } from '@/shared/decorators/cache-ttl.decorator';
import { InvalidateCache } from '@/shared/decorators/invalidate-cache.decorator';

@Controller('trainers')
@UseInterceptors(CacheInterceptor)
export class TrainerController {
  constructor(private readonly trainerService: TrainerService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @InvalidateCache('all_trainers')
  async create(@Body() data: CreateTrainerDTO) {
    return await this.trainerService.create(data);
  }

  @Get(':id')
  @CacheKey('trainer:{{id}}')
  @CacheTTL(3600)
  async getById(@Param('id') id: string) {
    return await this.trainerService.getById(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @InvalidateCache('trainer:{{id}}', 'all_trainers')
  async delete(@Param('id') id: string) {
    return await this.trainerService.delete(id);
  }

  // TODO: Add getAll endpoint if needed, for 'all_trainers' cache key to make sense
}
