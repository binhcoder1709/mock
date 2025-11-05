import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PlanRepository } from '../repositories/plan.repository';
import { CreatePlanRequestDto } from '../dto/request/create-plan.request.dto';
import { PlanResponseDto } from '../dto/response/plan.response.dto';
import { UpdatePlanRequestDto } from '../dto/request/update-plan.request.dto';
import { MESSAGE_KEY } from 'src/locales';
import { UserPlanRepository } from 'src/modules/user-plan/repositories/user-plan.repository';

@Injectable()
export class PlanService {
  constructor(
    private readonly planRepo: PlanRepository,
    private readonly userPlanRepo: UserPlanRepository,
  ) {}

  async createPlan(doc: CreatePlanRequestDto): Promise<PlanResponseDto> {
    const newPlan = await this.planRepo.createOne({
      ...doc,
    });

    return new PlanResponseDto(newPlan);
  }

  async getActivePlans(): Promise<PlanResponseDto[]> {
    const result = await this.planRepo.findAll();

    return result
      .filter((item) => item.isActive === true)
      .map((item) => new PlanResponseDto(item));
  }

  async updatePlan(
    id: string,
    doc: UpdatePlanRequestDto,
  ): Promise<PlanResponseDto> {
    const findPlan = await this.planRepo.findById(id);
    if (!findPlan) {
      throw new NotFoundException(MESSAGE_KEY.PLAN_NOT_FOUND);
    }

    const checkUserOfPlanCount =
      await this.userPlanRepo.userPlanCountWithPlanId(id);
    if (checkUserOfPlanCount > 0) {
      throw new BadRequestException(MESSAGE_KEY.PLAN_HAS_BEEN_USED);
    }

    try {
      const result = await this.planRepo.updateAndReturn(id, { ...doc });
      if (!result) {
        throw new NotFoundException(MESSAGE_KEY.PLAN_NOT_FOUND);
      }

      return new PlanResponseDto(result);
    } catch {
      throw new InternalServerErrorException(MESSAGE_KEY.INTERNAL_SERVER_ERROR);
    }
  }

  async deletePlan(id: string): Promise<void> {
    const findPlan = await this.planRepo.findById(id);
    if (!findPlan) {
      throw new NotFoundException(MESSAGE_KEY.PLAN_NOT_FOUND);
    }

    const checkUserOfPlanCount =
      await this.userPlanRepo.userPlanCountWithPlanId(id);
    if (checkUserOfPlanCount > 0) {
      throw new BadRequestException(MESSAGE_KEY.PLAN_HAS_BEEN_USED);
    }

    try {
      await this.planRepo.deleteOne(id);
    } catch {
      throw new InternalServerErrorException(MESSAGE_KEY.INTERNAL_SERVER_ERROR);
    }
  }
}
