import { Module } from '@nestjs/common';
import { OrderModule } from '../order/order.module';
import { UserSessionModule } from '../user-session/user-session.module';
import { UserModule } from '../user/user.module';
import { PaymentController } from './controllers/payment.controller';
import { ZaloPayService } from './services/zalopay.service';

@Module({
  imports: [OrderModule, UserModule, UserSessionModule],
  providers: [ZaloPayService],
  controllers: [PaymentController],
})
export class PaymentModule {}
