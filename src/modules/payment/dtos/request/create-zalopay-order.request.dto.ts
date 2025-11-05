import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreateOrderZaloPayRequestDto {
  @IsString()
  @ApiProperty()
  orderId: string;
}
