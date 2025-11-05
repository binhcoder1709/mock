import { Module } from '@nestjs/common';
import { UserPlanRepository } from './repositories/user-plan.repository';

@Module({
  providers: [UserPlanRepository],
  exports: [UserPlanRepository],
})
export class UserPlanModule {}
