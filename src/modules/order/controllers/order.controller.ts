import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { OrderService } from '../services/order.service';
import { ApiSuccessResponse } from 'src/common/decorators/swagger.decorator';
import { OrderResponseDto } from '../dtos/response/order.response.dto';
import { Request } from 'express';
import { CreateOrderRequestDto } from '../dtos/request/create-order.request.dto';

@Controller('/orders')
@UseGuards(AuthGuard)
@ApiTags('Order')
@ApiBearerAuth()
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  @ApiOperation({ summary: 'Create order' })
  @ApiSuccessResponse({ type: OrderResponseDto })
  async createOrder(
    @Req() req: Request,
    @Body() doc: CreateOrderRequestDto,
  ): Promise<OrderResponseDto> {
    return await this.orderService.createOrder(req.user.id, doc);
  }
}
