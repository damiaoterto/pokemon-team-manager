import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PokemonRepository } from '../../domain/repositories/pokemon.repository';
import { CreatePokemonDTO } from '../../presentation/http/dtos/create-pokemon.dto';
import { UpdatePokemonDTO } from '../../presentation/http/dtos/update-pokemon.dto';
import { PokemonProvider } from '../../interfaces/pokemon-provider.interface';
import { Pokemon } from '../../domain/entities/pokemon.entity';

@Injectable()
export class PokemonService {
  private readonly logger = new Logger(PokemonService.name);

  constructor(
    private readonly pokemonProvider: PokemonProvider,
    private readonly pokemonRepository: PokemonRepository,
  ) {}

  async getById(id: string) {
    const pokemon = await this.pokemonRepository.findById(id);
    if (!pokemon) {
      throw new NotFoundException('Pokemon not found');
    }
    return pokemon;
  }

  async update(id: string, data: UpdatePokemonDTO) {
    const pokemon = await this.getById(id);
    await this.pokemonRepository.update(id, data);
    return { ...pokemon, ...data };
  }

  async delete(id: string) {
    await this.getById(id);
    return this.pokemonRepository.delete(id);
  }

  async getByName(name: string) {
    const pokemon = await this.pokemonRepository.findByName(name);
    if (!pokemon) {
      throw new NotFoundException('pokemon not found');
    }

    return pokemon;
  }

  async allPokemons() {
    return this.pokemonRepository.findAll();
  }

  async resolvePokemon({ name }: CreatePokemonDTO) {
    const pokemonName = name.toLocaleLowerCase();
    const localPokemon = await this.pokemonRepository.findByName(pokemonName);

    if (localPokemon) return localPokemon;

    this.logger.log(
      `The pokemon ${pokemonName} not exists. Searching on PokéAPI`,
    );

    const externalPokemon = await this.pokemonProvider.getPokemon(pokemonName);
    if (!externalPokemon) {
      throw new NotFoundException(`Pokemon '${pokemonName}' not found`);
    }

    const newPokemon = Pokemon.create({
      externalId: externalPokemon.id,
      name: externalPokemon.name,
      types: externalPokemon.types.map((type) => type.type.name),
      spriteUrl: externalPokemon.sprites.front_shiny,
    });

    await this.pokemonRepository.save(newPokemon);

    return newPokemon;
  }

  async sync(name: string) {
    const pokemonName = name.toLocaleLowerCase();

    this.logger.log(`Syncing pokemon ${pokemonName} from external provider`);

    const externalPokemon = await this.pokemonProvider.getPokemon(pokemonName);
    if (!externalPokemon) {
      throw new NotFoundException(
        `Pokemon '${pokemonName}' not found in provider`,
      );
    }

    const localPokemon = await this.pokemonRepository.findByName(pokemonName);

    if (localPokemon) {
      localPokemon.spriteUrl = externalPokemon.sprites.front_shiny ?? '';
      localPokemon.types = externalPokemon.types.map((type) => type.type.name);
      await this.pokemonRepository.update(localPokemon.id!, {
        spriteUrl: localPokemon.spriteUrl,
        types: localPokemon.types,
      });
      return localPokemon;
    }

    const newPokemon = Pokemon.create({
      externalId: externalPokemon.id,
      name: externalPokemon.name,
      types: externalPokemon.types.map((type) => type.type.name),
      spriteUrl: externalPokemon.sprites.front_shiny ?? '',
    });

    await this.pokemonRepository.save(newPokemon);

    return newPokemon;
  }
}
