import { Module } from '@nestjs/common';
import { CourseModule } from '../course/course.module';
import { PlanModule } from '../plan/plan.module';
import { UserSessionModule } from '../user-session/user-session.module';
import { UserModule } from '../user/user.module';
import { AdminOrderController } from './controllers/order.admin.controller';
import { OrderController } from './controllers/order.controller';
import { OrderRepository } from './repositories/order.repository';
import { OrderService } from './services/order.service';

@Module({
  imports: [CourseModule, PlanModule, UserModule, UserSessionModule],
  providers: [OrderRepository, OrderService],
  controllers: [OrderController, AdminOrderController],
  exports: [OrderRepository],
})
export class OrderModule {}
