import { Module } from '@nestjs/common';
import { UserPlanModule } from '../user-plan/user-plan.module';
import { UserSessionModule } from '../user-session/user-session.module';
import { UserModule } from '../user/user.module';
import { AdminPlanController } from './controllers/plan.admin.controller';
import { PlanController } from './controllers/plan.controller';
import { PlanRepository } from './repositories/plan.repository';
import { PlanService } from './services/plan.service';

@Module({
  imports: [UserModule, UserSessionModule, UserPlanModule],
  providers: [PlanRepository, PlanService],
  controllers: [PlanController, AdminPlanController],
  exports: [PlanRepository],
})
export class PlanModule {}
