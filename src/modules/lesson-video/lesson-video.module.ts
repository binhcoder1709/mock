import { Module } from '@nestjs/common';
import { LessonVideoController } from 'src/modules/lesson-video/controllers/lesson-video.controller';
import { LessonVideoRepository } from 'src/modules/lesson-video/repositories/lesson-video.repository';
import { LessonVideoService } from 'src/modules/lesson-video/services/lesson-video.service';

@Module({
  providers: [LessonVideoRepository, LessonVideoService],
  controllers: [LessonVideoController],
})
export class LessonVideoModule {}
