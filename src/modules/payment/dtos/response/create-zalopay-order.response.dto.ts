import { ApiProperty } from '@nestjs/swagger';

export class CreateZaloPayOrderResponseDto {
  @ApiProperty()
  return_code: number;

  @ApiProperty()
  return_message: string;

  @ApiProperty()
  sub_return_code: number;

  @ApiProperty()
  sub_return_message: string;

  @ApiProperty()
  zp_trans_token: string;

  @ApiProperty()
  order_url: string;

  @ApiProperty()
  cashier_order_url: string;

  @ApiProperty()
  order_token: string;

  @ApiProperty()
  qr_code: string;

  constructor(partial: {
    return_code: number;
    return_message: string;
    sub_return_code: number;
    sub_return_message: string;
    zp_trans_token: string;
    order_url: string;
    cashier_order_url: string;
    order_token: string;
    qr_code: string;
  }) {
    this.cashier_order_url = partial.cashier_order_url;
    this.order_token = partial.order_token;
    this.order_url = partial.order_url;
    this.qr_code = partial.qr_code;
    this.return_code = partial.return_code;
    this.return_message = partial.return_message;
    this.sub_return_code = partial.sub_return_code;
    this.sub_return_message = partial.sub_return_message;
    this.zp_trans_token = partial.zp_trans_token;
  }
}
