import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import axios from 'axios';
import * as crypto from 'crypto';
import * as moment from 'moment';
import {
  CreateZaloPayOrderType,
  ZaloPayCallbackBodyParseDataEmbedAndItemType,
  ZaloPayCallbackBodyParseDataType,
  ZaloPayCallbackBodyRawType,
  ZaloPayCreateOrderBodyType,
} from 'src/common/types/payment.type';
import { CreateOrderZaloPayRequestDto } from '../dtos/request/create-zalopay-order.request.dto';
import { OrderRepository } from 'src/modules/order/repositories/order.repository';
import { MESSAGE_KEY } from 'src/locales';
import { CreateZaloPayOrderResponseDto } from '../dtos/response/create-zalopay-order.response.dto';
import { ZaloPayCallbackResponseDto } from '../dtos/response/zalopay-callback.response.dto';
import { OrderStatus } from 'src/common/enums/order.enum';

@Injectable()
export class ZaloPayService {
  private readonly config = {
    app_id: process.env.ZALOPAY_APP_ID!,
    key1: process.env.ZALOPAY_KEY1!,
    key2: process.env.ZALOPAY_KEY2!,
    endpoint: process.env.ZALOPAY_ENDPOINT!,
  };

  constructor(private readonly orderRepo: OrderRepository) {}

  async createZaloPayOrder(
    userId: string,
    doc: CreateOrderZaloPayRequestDto,
  ): Promise<CreateZaloPayOrderResponseDto> {
    const findOrder = await this.orderRepo.findById(doc.orderId);
    if (!findOrder) {
      throw new NotFoundException(MESSAGE_KEY.ORDER_NOT_FOUND);
    }

    // const transID = Math.floor(Math.random() * 1000000);
    const transID = findOrder.orderCode;
    const app_trans_id = `${moment().format('YYMMDD')}_${transID}`;

    const embed_data = { orderId: findOrder.id };
    const items = [{ orderId: findOrder.id }];

    const callbackUrl = process.env.ZALOPAY_CALLBACK_URL!;

    const order: ZaloPayCreateOrderBodyType = {
      app_id: this.config.app_id,
      app_trans_id,
      app_user: userId,
      app_time: Date.now(),
      item: JSON.stringify(items),
      embed_data: JSON.stringify(embed_data),
      amount: findOrder.totalAmount,
      description: `Thanh toán đơn hàng #${transID}`,
      bank_code: 'zalopayapp',
      callback_url: callbackUrl,
    };

    const data = `${order.app_id}|${order.app_trans_id}|${order.app_user}|${order.amount}|${order.app_time}|${order.embed_data}|${order.item}`;
    order['mac'] = crypto
      .createHmac('sha256', this.config.key1)
      .update(data)
      .digest('hex');

    try {
      const response = await axios.post<CreateZaloPayOrderType>(
        this.config.endpoint,
        null,
        {
          params: order,
        },
      );

      return new CreateZaloPayOrderResponseDto(response.data);
    } catch {
      throw new InternalServerErrorException(MESSAGE_KEY.INTERNAL_SERVER_ERROR);
    }
  }

  async callback(
    body: ZaloPayCallbackBodyRawType,
  ): Promise<ZaloPayCallbackResponseDto> {
    const { data, mac } = body;

    const parsedData = JSON.parse(data) as ZaloPayCallbackBodyParseDataType;

    const parseDataEmbedAndItem: ZaloPayCallbackBodyParseDataEmbedAndItemType =
      {
        ...parsedData,
        embed_data: JSON.parse(parsedData.embed_data) as { orderId: string },
        item: JSON.parse(parsedData.item) as { orderId: string }[],
      };

    const calculatedMac = crypto
      .createHmac('sha256', this.config.key2)
      .update(data)
      .digest('hex');

    if (calculatedMac !== mac) {
      await this.orderRepo.updateOrderAfterPayment(
        parseDataEmbedAndItem.embed_data.orderId,
        OrderStatus.FAILED,
        parseDataEmbedAndItem.app_trans_id,
      );

      return new ZaloPayCallbackResponseDto({
        return_code: -1,
        return_message: 'Invalid MAC',
      });
    }

    await this.orderRepo.updateOrderAfterPayment(
      parseDataEmbedAndItem.embed_data.orderId,
      OrderStatus.SUCCESS,
      parseDataEmbedAndItem.app_trans_id,
      new Date(),
    );

    return new ZaloPayCallbackResponseDto({
      return_code: 1,
      return_message: 'Order processed',
    });
  }
}
