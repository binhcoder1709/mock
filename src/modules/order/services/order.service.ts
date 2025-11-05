import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { OrderDetailType } from 'src/common/enums/order.enum';
import { PaginationResponse } from 'src/common/interfaces/response.interface';
import { MESSAGE_KEY } from 'src/locales';
import { CourseRepository } from 'src/modules/course/repositories/course.repository';
import { PlanRepository } from 'src/modules/plan/repositories/plan.repository';
import { UserRepository } from 'src/modules/user/repositories/user.repository';
import { User } from 'src/shared/database/mysql/entities/user.entity';
import { CreateOrderRequestDto } from '../dtos/request/create-order.request.dto';
import { OrderResponseDto } from '../dtos/response/order.response.dto';
import { OrderRepository } from '../repositories/order.repository';

@Injectable()
export class OrderService {
  constructor(
    private readonly orderRepo: OrderRepository,
    private readonly userRepo: UserRepository,
    private readonly planRepo: PlanRepository,
    private readonly courseRepo: CourseRepository,
  ) {}

  async createOrder(
    userId: string,
    doc: CreateOrderRequestDto,
  ): Promise<OrderResponseDto> {
    const findUser = (await this.userRepo.findOneById(userId)) as User;

    const refs =
      doc.type === OrderDetailType.PLAN
        ? await this.planRepo.findByIds(doc.refIds)
        : await this.courseRepo.findByIds(doc.refIds);
    if (refs.length === 0) {
      throw new NotFoundException(
        doc.type === OrderDetailType.PLAN
          ? MESSAGE_KEY.PLAN_NOT_FOUND
          : MESSAGE_KEY.COURSE_NOT_FOUND,
      );
    }

    const totalAmount = refs.reduce((sum, item) => sum + item.price, 0);

    try {
      const newOrder = await this.orderRepo.createOrder({
        orderCode: String(Math.floor(Math.random() * 1000000)),
        user: findUser,
        paymentMethod: doc.paymentMethod,
      });

      await this.orderRepo.createMultipleOrderDetail(
        doc.refIds.map((item) => ({
          order: newOrder,
          refId: item,
          type: doc.type,
        })),
      );

      const updatedTotalAmount =
        await this.orderRepo.updateTotalAmountAndReturn(
          newOrder.id,
          totalAmount,
        );

      if (!updatedTotalAmount) {
        throw new InternalServerErrorException(
          MESSAGE_KEY.INTERNAL_SERVER_ERROR,
        );
      }

      return new OrderResponseDto(updatedTotalAmount);
    } catch (error: any) {
      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(MESSAGE_KEY.INTERNAL_SERVER_ERROR);
    }
  }

  async getAllOrders(
    pagination: PaginationDto,
  ): Promise<PaginationResponse<OrderResponseDto>> {
    const results = await this.orderRepo.findAllWithPagination(
      pagination.limit,
      pagination.offset,
    );

    return {
      items: results.data.map((item) => new OrderResponseDto(item)),
      limit: pagination.limit,
      offset: pagination.offset,
      total: results.total,
      totalPages: Math.ceil(results.total / pagination.limit),
    };
  }
}
