import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { ZaloPayService } from '../services/zalopay.service';
import { Request } from 'express';
import { ZaloPayCallbackBodyRawType } from 'src/common/types/payment.type';
import { CreateOrderZaloPayRequestDto } from '../dtos/request/create-zalopay-order.request.dto';
import { CreateZaloPayOrderResponseDto } from '../dtos/response/create-zalopay-order.response.dto';
import {
  ApiBearerAuth,
  ApiExcludeEndpoint,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { ApiSuccessResponse } from 'src/common/decorators/swagger.decorator';
import { AuthGuard } from 'src/common/guards/auth.guard';

@Controller('/payments')
@ApiTags('Payment')
@ApiBearerAuth()
export class PaymentController {
  constructor(private readonly zaloPayService: ZaloPayService) {}

  @Post('/zalopay/create-order')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Create zalopay order' })
  @ApiSuccessResponse({ type: CreateZaloPayOrderResponseDto })
  async createZaloPayOrder(
    @Req() req: Request,
    @Body() doc: CreateOrderZaloPayRequestDto,
  ): Promise<CreateZaloPayOrderResponseDto> {
    return await this.zaloPayService.createZaloPayOrder(req.user.id, doc);
  }

  @Post('/zalopay/callback')
  @ApiExcludeEndpoint()
  zaloPayCallback(@Req() req: Request) {
    console.log(req.body);

    const body = req.body as ZaloPayCallbackBodyRawType;

    return this.zaloPayService.callback(body);
  }
}
