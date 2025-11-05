import { ApiProperty } from '@nestjs/swagger';
import { OrderDetailType } from 'src/common/enums/order.enum';
import { OrderDetail } from 'src/shared/database/mysql/entities/order-detail.entity';

export class OrderDetailResponseDto {
  @ApiProperty()
  refId: string;

  @ApiProperty({ enum: OrderDetailType })
  type: OrderDetailType;

  constructor(partial: OrderDetail) {
    this.refId = partial.refId;
    this.type = partial.type;
  }
}
