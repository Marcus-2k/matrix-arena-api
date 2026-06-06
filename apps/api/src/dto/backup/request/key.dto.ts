import { IsNotEmpty, IsString } from 'class-validator';

export class KeyRequestDto {
  @IsString()
  @IsNotEmpty()
  readonly key: string;
}
