import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { PlanService } from '../services/plan.service';
import { ApiSuccessResponse } from 'src/common/decorators/swagger.decorator';
import { PlanResponseDto } from '../dto/response/plan.response.dto';

@Controller('/plans')
@UseGuards(AuthGuard)
@ApiTags('Plan')
@ApiBearerAuth()
export class PlanController {
  constructor(private readonly planService: PlanService) {}

  @Get()
  @ApiOperation({ summary: 'Get plans' })
  @ApiSuccessResponse({ type: PlanResponseDto, isArray: true })
  async getPlans(): Promise<PlanResponseDto[]> {
    return await this.planService.getActivePlans();
  }
}
