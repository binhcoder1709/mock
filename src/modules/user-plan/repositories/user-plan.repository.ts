import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserPlan } from 'src/shared/database/mysql/entities/user-plan.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserPlanRepository {
  constructor(
    @InjectRepository(UserPlan)
    private readonly UserPlanRepo: Repository<UserPlan>,
  ) {}

  async userPlanCountWithPlanId(planId: string): Promise<number> {
    return await this.UserPlanRepo.countBy({ plan: { id: planId } });
  }

  async findByUserIdRelation(userId: string): Promise<UserPlan | null> {
    return await this.UserPlanRepo.findOne({
      where: { user: { id: userId } },
      relations: ['plan'],
    });
  }
}
