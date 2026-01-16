import { CacheInterceptor } from '@/shared/interceptors/cache.interceptor';
import { Body, Controller, Post, UseInterceptors } from '@nestjs/common';
import { CreatePokemonDTO } from '../dtos/create-pokemon.dto';
import { InvalidateCache } from '@/shared/decorators/invalidate-cache.decorator';
import { PokemonService } from '@/modules/pokemon/application/services/pokemon.service';

@Controller({ path: 'pokemons', version: '1' })
@UseInterceptors(CacheInterceptor)
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}

  @Post()
  @InvalidateCache('all_pokemons')
  async createNew(@Body() data: CreatePokemonDTO) {
    return await this.pokemonService.resolvePokemon(data);
  }
}
