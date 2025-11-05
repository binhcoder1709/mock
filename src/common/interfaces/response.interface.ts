import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class BaseResponse<T> {
  @ApiProperty({ default: 200 })
  statusCode: number;

  @ApiProperty({ type: Date })
  timestamp: Date;

  @ApiProperty()
  path: string;

  @ApiProperty()
  data: T;
}

export class PaginationResponse<T> {
  @ApiProperty()
  items: T[];

  @ApiProperty()
  total: number;

  @ApiProperty()
  offset: number;

  @ApiProperty()
  limit: number;

  @ApiPropertyOptional({ nullable: true })
  totalPages?: number;
}

export class BooleanResponse {
  @ApiProperty({ type: Boolean, default: true })
  success: boolean = true;
}
