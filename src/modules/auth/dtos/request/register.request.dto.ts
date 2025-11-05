import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

export class RegisterRequestDto {
  @IsEmail()
  @ApiProperty()
  email: string;

  @IsString()
  @Matches(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/, {
    message:
      'Password must contain at least eight characters, at least one number and both lower and uppercase letters and special characters',
  })
  @ApiProperty()
  password: string;

  @IsString()
  @ApiProperty()
  fullName: string;

  @IsOptional()
  @IsString()
  @MaxLength(10)
  @ApiPropertyOptional()
  phoneNumber?: string;
}
