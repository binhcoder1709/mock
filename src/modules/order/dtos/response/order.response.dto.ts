import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  OrderStatus,
  PaymentCurrency,
  PaymentMethod,
} from 'src/common/enums/order.enum';
import { Order } from 'src/shared/database/mysql/entities/order.entity';
import { OrderDetailResponseDto } from './order-detail.response.dto';

export class OrderResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  orderCode: string;

  @ApiProperty({ type: [OrderDetailResponseDto] })
  orderDetail: OrderDetailResponseDto[];

  @ApiProperty()
  totalAmount: number;

  @ApiProperty({ enum: PaymentMethod })
  paymentMethod: PaymentMethod;

  @ApiProperty({ enum: PaymentCurrency })
  currency: PaymentCurrency;

  @ApiProperty({ enum: OrderStatus })
  status: OrderStatus;

  @ApiPropertyOptional()
  transactionId?: string;

  @ApiPropertyOptional()
  paidAt?: Date;

  constructor(partial: Order) {
    this.id = partial.id;
    this.orderCode = partial.orderCode;
    this.totalAmount = partial.totalAmount;
    this.paymentMethod = partial.paymentMethod;
    this.currency = partial.currency;
    this.status = partial.status;
    this.transactionId = partial.transactionId;
    this.paidAt = partial.paidAt;
    this.orderDetail = partial.orderDetails;
  }
}
