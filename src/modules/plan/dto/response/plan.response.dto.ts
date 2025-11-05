import { ApiProperty } from '@nestjs/swagger';
import { PlanResetInterval, PlanType } from 'src/common/enums/plan.enum';
import { Plan } from 'src/shared/database/mysql/entities/plan.entity';

export class PlanResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ enum: PlanType })
  type: PlanType;

  @ApiProperty()
  description: string;

  @ApiProperty()
  maxRequestsPerDay: number;

  @ApiProperty()
  maxTokensPerRequest: number;

  @ApiProperty()
  maxFileUploadSize: number;

  @ApiProperty()
  price: number;

  @ApiProperty({ enum: PlanResetInterval })
  resetInterval: PlanResetInterval;

  constructor(partial: Plan) {
    this.id = partial.id;
    this.name = partial.name;
    this.type = partial.type;
    this.description = partial.description;
    this.maxRequestsPerDay = partial.maxRequestsPerDay;
    this.maxTokensPerRequest = partial.maxTokensPerRequest;
    this.maxFileUploadSize = partial.maxFileUploadSize;
    this.price = partial.price;
    this.resetInterval = partial.resetInterval;
  }
}
