import { CacheInterceptor } from '@/shared/interceptors/cache.interceptor';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { CreatePokemonDTO } from '../dtos/create-pokemon.dto';
import { UpdatePokemonDTO } from '../dtos/update-pokemon.dto';
import { InvalidateCache } from '@/shared/decorators/invalidate-cache.decorator';
import { PokemonService } from '@/modules/pokemon/application/services/pokemon.service';
import { CacheKey } from '@/shared/decorators/cache-key.decorator';

@Controller({ path: 'pokemons', version: '1' })
@UseInterceptors(CacheInterceptor)
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}

  @Get(':name')
  @CacheKey('pokemon:name:{{name}}')
  async getByName(@Param('name') name: string) {
    return await this.pokemonService.getByName(name);
  }

  @Get('id/:id')
  @CacheKey('pokemon:{{id}}')
  async getById(@Param('id') id: string) {
    return await this.pokemonService.getById(id);
  }

  @Get()
  @CacheKey('all_pokemons')
  async allPokemons() {
    return await this.pokemonService.allPokemons();
  }

  @Post()
  @InvalidateCache('all_pokemons')
  async createNew(@Body() data: CreatePokemonDTO) {
    return await this.pokemonService.resolvePokemon(data);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.ACCEPTED)
  @InvalidateCache('pokemon:{{id}}', 'all_pokemons', 'pokemon:name:{{name}}')
  async updatePokemon(@Param('id') id: string, @Body() data: UpdatePokemonDTO) {
    return await this.pokemonService.update(id, data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.ACCEPTED)
  @InvalidateCache('pokemon:{{id}}', 'all_pokemons')
  async deletePokemon(@Param('id') id: string) {
    return await this.pokemonService.delete(id);
  }
}
