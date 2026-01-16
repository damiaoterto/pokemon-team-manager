import { IsInt, IsNotEmpty, IsString, Length, Min } from 'class-validator';

export class CreateTrainerDTO {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsInt()
  @Min(10)
  age: number;

  @IsString()
  @IsNotEmpty()
  @Length(8, 8)
  cep: string;
}
