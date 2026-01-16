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
import { TeamsService } from '../../../application/services/teams.service';
import { CreateTeamDTO } from '../dtos/create-team.dto';
import { CacheInterceptor } from '@/shared/interceptors/cache.interceptor';
import { CacheKey } from '@/shared/decorators/cache-key.decorator';
import { CacheTTL } from '@/shared/decorators/cache-ttl.decorator';
import { InvalidateCache } from '@/shared/decorators/invalidate-cache.decorator';

@Controller('teams')
@UseInterceptors(CacheInterceptor)
export class TeamsController {
  constructor(private readonly teamsService: TeamsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @InvalidateCache('all_teams')
  async create(@Body() data: CreateTeamDTO) {
    return await this.teamsService.create(data);
  }

  @Post(':id/pokemons/:pokemonId')
  @HttpCode(HttpStatus.OK)
  @InvalidateCache('team:{{id}}', 'all_teams')
  async addPokemon(
    @Param('id') id: string,
    @Param('pokemonId') pokemonId: string,
  ) {
    return await this.teamsService.addPokemon(id, pokemonId);
  }

  @Delete(':id/pokemons/:pokemonId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @InvalidateCache('team:{{id}}', 'all_teams')
  async removePokemon(
    @Param('id') id: string,
    @Param('pokemonId') pokemonId: string,
  ) {
    return await this.teamsService.removePokemon(id, pokemonId);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @InvalidateCache('team:{{id}}', 'all_teams')
  async delete(@Param('id') id: string) {
    return await this.teamsService.delete(id);
  }

  @Get(':id')
  @CacheKey('team:{{id}}')
  @CacheTTL(3600)
  async getById(@Param('id') id: string) {
    return await this.teamsService.getById(id);
  }
}
