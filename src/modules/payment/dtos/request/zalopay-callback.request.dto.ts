import { IsString } from 'class-validator';

export class ZaloPayCallbackRequestDto {
  @IsString()
  appid: string;

  @IsString()
  app_trans_id: string;

  @IsString()
  amount: number;

  @IsString()
  zp_trans_id: string;

  @IsString()
  user_fee_amount: number;

  @IsString()
  status: string;

  @IsString()
  checksum: string;
}
