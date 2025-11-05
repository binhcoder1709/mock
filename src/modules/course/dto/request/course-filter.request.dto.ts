import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CourseFilterRequestDto {
  @IsOptional()
  @IsString()
  @ApiPropertyOptional()
  search?: string;
}
