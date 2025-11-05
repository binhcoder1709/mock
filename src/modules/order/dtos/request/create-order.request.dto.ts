import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsEnum } from 'class-validator';
import { OrderDetailType, PaymentMethod } from 'src/common/enums/order.enum';

export class CreateOrderRequestDto {
  @IsEnum(PaymentMethod)
  @ApiProperty({ enum: PaymentMethod })
  paymentMethod: PaymentMethod;

  @IsArray()
  @ApiProperty()
  refIds: string[];

  @IsEnum(OrderDetailType)
  @ApiProperty({ enum: OrderDetailType })
  type: OrderDetailType;
}
