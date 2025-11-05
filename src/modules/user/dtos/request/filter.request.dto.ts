import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class FilterUserRequestDto {
  @IsOptional()
  @IsString()
  @ApiPropertyOptional()
  search?: string;
}
