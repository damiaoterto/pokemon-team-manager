import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import {
  AddressData,
  AddressProvider,
} from '../../domain/interfaces/address-provider.interface';
import axios from 'axios';
import { ConfigService } from '@nestjs/config';

interface ViaCepResponse {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

@Injectable()
export class ViaCepAdapter implements AddressProvider {
  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async getAddress(cep: string): Promise<AddressData | null> {
    try {
      const cleanCep = cep.replace(/\D/g, '');
      const baseUrl = this.configService.get('viacep.baseUrl');

      const { data } = await firstValueFrom(
        this.httpService.get<ViaCepResponse>(`${baseUrl}/${cleanCep}/json/`),
      );

      if (data.erro) {
        return null;
      }

      return {
        cep: data.cep,
        street: data.logradouro,
        neighborhood: data.bairro,
        city: data.localidade,
        state: data.uf,
      };
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 400) {
        return null;
      }
      throw error;
    }
  }
}
