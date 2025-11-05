import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class RefreshTokenRequestDto {
  @IsString()
  @ApiProperty()
  refreshToken: string;
}
