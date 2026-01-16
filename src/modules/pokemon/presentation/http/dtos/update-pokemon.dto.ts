import { PartialType } from '@nestjs/swagger';
import { CreatePokemonDTO } from './create-pokemon.dto';

export class UpdatePokemonDTO extends PartialType(CreatePokemonDTO) {}
