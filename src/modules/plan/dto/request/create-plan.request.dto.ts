import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  Validate,
} from 'class-validator';
import { PlanResetInterval, PlanType } from 'src/common/enums/plan.enum';
import { IsPriceValidForFreePlan } from 'src/common/validators/free-plan.validator';

export class CreatePlanRequestDto {
  @IsString()
  @ApiProperty()
  name: string;

  @IsString()
  @ApiProperty()
  description: string;

  @IsEnum(PlanType)
  @ApiProperty({ enum: PlanType })
  type: PlanType;

  @IsNumber()
  @Min(0)
  @ApiProperty()
  maxRequestsPerDay: number;

  @IsNumber()
  @Min(0)
  @ApiProperty()
  maxTokensPerRequest: number;

  @IsNumber()
  @Min(0)
  @ApiProperty()
  maxFileUploadSize: number;

  @IsOptional()
  @Validate(IsPriceValidForFreePlan)
  @IsNumber()
  @Min(0)
  @ApiPropertyOptional()
  price?: number;

  @IsEnum(PlanResetInterval)
  @ApiProperty({ enum: PlanResetInterval })
  resetInterval: PlanResetInterval;
}
