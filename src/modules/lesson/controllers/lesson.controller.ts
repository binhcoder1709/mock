import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ApiSuccessResponse } from 'src/common/decorators/swagger.decorator';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { NoContentResponse } from 'src/common/interceptors/no-content-response.interceptor';
import { BooleanResponse } from 'src/common/interfaces/response.interface';
import { CreateLessonRequestDto } from 'src/modules/lesson/dto/request/create-lesson.request.dto';
import { LessonResponseDto } from 'src/modules/lesson/dto/response/lesson.response.dto';
import { LessonService } from 'src/modules/lesson/services/lesson.service';

@Controller('/lessons')
@UseGuards(AuthGuard)
@ApiTags('Lessons')
@ApiBearerAuth()
export class LessonController {
  constructor(private readonly lessonService: LessonService) {}

  @Get('/:id')
  @ApiOperation({ summary: 'Get lesson by ID' })
  @ApiSuccessResponse({ type: LessonResponseDto })
  async getLessonById(@Param('id') id: string): Promise<LessonResponseDto> {
    return this.lessonService.getLessonById(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a lesson' })
  @ApiSuccessResponse({ type: LessonResponseDto })
  async createLesson(
    @Body() doc: CreateLessonRequestDto,
  ): Promise<LessonResponseDto> {
    return this.lessonService.createLesson(doc);
  }

  @Delete('/:id')
  @UseInterceptors(NoContentResponse)
  @ApiOperation({ summary: 'Delete lesson by ID' })
  @ApiSuccessResponse({ type: BooleanResponse })
  async deleteLesson(@Param('id') id: string): Promise<void> {
    return this.lessonService.deleteLesson(id);
  }
}
