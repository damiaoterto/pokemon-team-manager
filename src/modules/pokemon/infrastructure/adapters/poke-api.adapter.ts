import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import {
  PokemonExternalData,
  PokemonProvider,
} from '../../interfaces/pokemon-provider.interface';
import axios from 'axios';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PokeApiAdapter implements PokemonProvider {
  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async getPokemon(idOrName: string): Promise<PokemonExternalData | null> {
    try {
      const baseUrl = this.configService.get<string>('pokeApi.baseUrl');

      const { data } = await firstValueFrom(
        this.httpService.get<PokemonExternalData>(
          `${baseUrl}/pokemon/${idOrName}`,
        ),
      );

      return data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return null;
      }

      throw error;
    }
  }
}
