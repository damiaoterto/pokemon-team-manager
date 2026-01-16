import { ApiProperty } from '@nestjs/swagger';
import { IsDefined, IsNotEmpty, IsString, Length } from 'class-validator';

export class CreatePokemonDTO {
  @ApiProperty()
  @IsNotEmpty()
  @IsDefined()
  @IsString()
  @Length(3, 150)
  name: string;
}
