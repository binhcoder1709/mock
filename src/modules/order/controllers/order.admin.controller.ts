import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { OrderService } from '../services/order.service';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ApiSuccessPaginatedResponse } from 'src/common/decorators/swagger.decorator';
import { OrderResponseDto } from '../dtos/response/order.response.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { PaginationResponse } from 'src/common/interfaces/response.interface';
import { AuthGuard } from 'src/common/guards/auth.guard';

@Controller('/admin/orders')
@UseGuards(AuthGuard)
@ApiTags('Order')
@ApiBearerAuth()
export class AdminOrderController {
  constructor(private readonly orderService: OrderService) {}

  @Get()
  @ApiOperation({ summary: 'Get all orders' })
  @ApiSuccessPaginatedResponse({ type: OrderResponseDto, isArray: true })
  async getAllOrders(
    @Query() pagination: PaginationDto,
  ): Promise<PaginationResponse<OrderResponseDto>> {
    return await this.orderService.getAllOrders(pagination);
  }
}
