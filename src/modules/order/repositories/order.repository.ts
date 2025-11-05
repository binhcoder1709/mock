import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DbName } from 'src/common/constrants';
import { OrderStatus } from 'src/common/enums/order.enum';
import { OrderDetail } from 'src/shared/database/mysql/entities/order-detail.entity';
import { Order } from 'src/shared/database/mysql/entities/order.entity';
import { Repository, UpdateResult } from 'typeorm';

@Injectable()
export class OrderRepository {
  constructor(
    @InjectRepository(Order) private readonly OrderRepo: Repository<Order>,
    @InjectRepository(OrderDetail)
    private readonly OrderDetailRepo: Repository<OrderDetail>,
  ) {}

  async findAllWithPagination(
    limit: number,
    offset: number,
    // search?: string,
  ): Promise<{ data: Order[]; total: number }> {
    const [orders, total] = await this.OrderRepo.createQueryBuilder(
      DbName.ORDER,
    )
      // .where(`${DbName.CONVERSATION}.title LIKE :search`, {
      //   search: `%${search}%`,
      // })
      .skip(offset)
      .take(limit)
      .getManyAndCount();

    return {
      data: orders,
      total,
    };
  }

  async findById(id: string): Promise<Order | null> {
    return await this.OrderRepo.findOneBy({ id });
  }

  async createOrder(doc: Partial<Order>): Promise<Order> {
    return await this.OrderRepo.save(doc);
  }

  async updateTotalAmountAndReturn(
    orderId: string,
    totalAmount: number,
  ): Promise<Order | null> {
    await this.OrderRepo.update(orderId, { totalAmount });

    return await this.OrderRepo.findOneBy({ id: orderId });
  }

  async updateOrderAfterPayment(
    id: string,
    status: OrderStatus,
    transactionId: string,
    paidAt?: Date,
  ): Promise<UpdateResult> {
    return await this.OrderRepo.update(id, {
      status,
      transactionId,
      paidAt,
    });
  }

  async createMultipleOrderDetail(
    doc: Partial<OrderDetail>[],
  ): Promise<OrderDetail[]> {
    return await this.OrderDetailRepo.save(doc);
  }
}
