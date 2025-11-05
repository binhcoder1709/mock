import {
  Body,
  Controller,
  Delete,
  Param,
  Patch,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { PlanService } from '../services/plan.service';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ApiSuccessResponse } from 'src/common/decorators/swagger.decorator';
import { PlanResponseDto } from '../dto/response/plan.response.dto';
import { CreatePlanRequestDto } from '../dto/request/create-plan.request.dto';
import { UpdatePlanRequestDto } from '../dto/request/update-plan.request.dto';
import { NoContentResponse } from 'src/common/interceptors/no-content-response.interceptor';
import { BooleanResponse } from 'src/common/interfaces/response.interface';
import { AuthGuard } from 'src/common/guards/auth.guard';

@Controller('/admin/plans')
@UseGuards(AuthGuard)
@ApiTags('Plan')
@ApiBearerAuth()
export class AdminPlanController {
  constructor(private readonly planService: PlanService) {}

  @Post()
  @ApiOperation({ summary: 'Create plan' })
  @ApiSuccessResponse({ type: PlanResponseDto })
  async createPlan(
    @Body() doc: CreatePlanRequestDto,
  ): Promise<PlanResponseDto> {
    return await this.planService.createPlan(doc);
  }

  @Patch('/:id')
  @ApiOperation({ summary: 'Update plan' })
  @ApiSuccessResponse({ type: PlanResponseDto })
  async updatePlan(
    @Param('id') id: string,
    @Body() doc: UpdatePlanRequestDto,
  ): Promise<PlanResponseDto> {
    return await this.planService.updatePlan(id, doc);
  }

  @Delete('/:id')
  @UseInterceptors(NoContentResponse)
  @ApiOperation({ summary: 'Delete plan' })
  @ApiSuccessResponse({ type: BooleanResponse })
  async deletePlan(@Param('id') id: string): Promise<void> {
    return await this.planService.deletePlan(id);
  }
}
