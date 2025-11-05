import { ApiProperty } from '@nestjs/swagger';
import { IsString, Matches } from 'class-validator';

export class UpdatePasswordRequestDto {
  @IsString()
  @Matches(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/, {
    message:
      'Password must contain at least eight characters, at least one number and both lower and uppercase letters and special characters',
  })
  @ApiProperty()
  currentPassword: string;

  @IsString()
  @Matches(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/, {
    message:
      'Password must contain at least eight characters, at least one number and both lower and uppercase letters and special characters',
  })
  @ApiProperty()
  newPassword: string;
}
