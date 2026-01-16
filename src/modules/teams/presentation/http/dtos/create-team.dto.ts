import { IsNotEmpty, IsString, IsArray, IsUUID } from 'class-validator';

export class CreateTeamDTO {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsUUID()
  @IsNotEmpty()
  trainerId: string;

  @IsArray()
  @IsUUID('4', { each: true })
  pokemonIds: string[];
}
