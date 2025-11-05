import { DbName } from 'src/common/constrants';
import { OrderDetailType } from 'src/common/enums/order.enum';
import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Order } from './order.entity';

@Entity({ name: DbName.ORDER_DETAIL })
export class OrderDetail extends BaseEntity {
  @Column({ type: 'uuid' })
  refId: string;

  @ManyToOne(() => Order, (order) => order.orderDetails, {
    onDelete: 'CASCADE',
    eager: true,
  })
  order: Order;

  @Column({ type: 'enum', enum: OrderDetailType })
  type: OrderDetailType;
}
