import { DbName } from 'src/common/constrants';
import {
  OrderStatus,
  PaymentCurrency,
  PaymentMethod,
} from 'src/common/enums/order.enum';
import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import { OrderDetail } from './order-detail.entity';
import { User } from './user.entity';

@Entity({ name: DbName.ORDER })
export class Order extends BaseEntity {
  @Column({ type: 'varchar' })
  orderCode: string;

  @ManyToOne(() => User, (user) => user.orders)
  user: User;

  @OneToMany(() => OrderDetail, (orderDetail) => orderDetail.order, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  orderDetails: OrderDetail[];

  @Column({ type: 'int', default: 0 })
  totalAmount: number;

  @Column({ type: 'enum', enum: PaymentMethod, name: 'payment_method' })
  paymentMethod: PaymentMethod;

  @Column({ type: 'enum', enum: PaymentCurrency, default: PaymentCurrency.VND })
  currency: PaymentCurrency;

  @Column({ type: 'enum', enum: OrderStatus, default: OrderStatus.PENDING })
  status: OrderStatus;

  @Column({ type: 'varchar', nullable: true, name: 'transaction_id' })
  transactionId?: string;

  @Column({ type: 'datetime', name: 'paid_at', nullable: true })
  paidAt?: Date;
}
