import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ApiSuccessResponse } from 'src/common/decorators/swagger.decorator';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { CreateLessonVideoRequestDto } from 'src/modules/lesson-video/dto/request/create-lesson-video.request.dto';
import { LessonVideoResponseDto } from 'src/modules/lesson-video/dto/response/lesson-video.response.dto';
import { LessonVideoService } from 'src/modules/lesson-video/services/lesson-video.service';

@Controller('/lesson-videos')
@UseGuards(AuthGuard)
@ApiTags('Lesson Videos')
@ApiBearerAuth()
export class LessonVideoController {
  constructor(private readonly lessonVideoService: LessonVideoService) {}

  @Post()
  @ApiOperation({ summary: 'Create a lesson video' })
  @ApiSuccessResponse({ type: LessonVideoResponseDto })
  async createLessonVideo(
    @Body() doc: CreateLessonVideoRequestDto,
  ): Promise<LessonVideoResponseDto> {
    return await this.lessonVideoService.createLessonVideo(doc);
  }
}
