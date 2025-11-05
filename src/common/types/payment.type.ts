export type ZaloPayCreateOrderBodyType = {
  app_id: string;
  app_trans_id: string;
  app_user: string;
  app_time: number;
  item: string;
  embed_data: string;
  amount: number;
  description: string;
  bank_code: string;
  callback_url: string;
};

export type ZaloPayCallbackBodyRawType = {
  data: string;
  mac: string;
  type: number;
};

export type ZaloPayCallbackBodyParseDataType = {
  app_id: number;
  app_trans_id: string;
  app_time: number;
  app_user: string;
  amount: number;
  embed_data: string;
  item: string;
  zp_trans_id: number;
  server_time: number;
  channel: number;
  merchant_user_id: string;
  zp_user_id: string;
  user_fee_amount: number;
  discount_amount: number;
};

export type ZaloPayCallbackBodyParseDataEmbedAndItemType = {
  app_id: number;
  app_trans_id: string;
  app_time: number;
  app_user: string;
  amount: number;
  embed_data: { orderId: string };
  item: { orderId: string }[];
  zp_trans_id: number;
  server_time: number;
  channel: number;
  merchant_user_id: string;
  zp_user_id: string;
  user_fee_amount: number;
  discount_amount: number;
};

export type CreateZaloPayOrderType = {
  return_code: number;
  return_message: string;
  sub_return_code: number;
  sub_return_message: string;
  zp_trans_token: string;
  order_url: string;
  cashier_order_url: string;
  order_token: string;
  qr_code: string;
};
