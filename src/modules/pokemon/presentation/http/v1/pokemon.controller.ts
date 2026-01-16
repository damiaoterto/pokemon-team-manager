import { CacheInterceptor } from '@/shared/interceptors/cache.interceptor';
import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { CreatePokemonDTO } from '../dtos/create-pokemon.dto';
import { InvalidateCache } from '@/shared/decorators/invalidate-cache.decorator';
import { PokemonService } from '@/modules/pokemon/application/services/pokemon.service';
import { CacheKey } from '@/shared/decorators/cache-key.decorator';

@Controller({ path: 'pokemons', version: '1' })
@UseInterceptors(CacheInterceptor)
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}

  @Get(':name')
  @CacheKey('product:{{name}}')
  async getByName(@Param('name') name: string) {
    return await this.pokemonService.getByName(name);
  }

  @Get()
  @CacheKey('all_products')
  async allPokemons() {
    return await this.pokemonService.allPokemons();
  }

  @Post()
  @InvalidateCache('all_pokemons')
  async createNew(@Body() data: CreatePokemonDTO) {
    return await this.pokemonService.resolvePokemon(data);
  }
}
