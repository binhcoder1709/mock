import { Module } from '@nestjs/common';
import { CourseModule } from 'src/modules/course/course.module';
import { LessonController } from 'src/modules/lesson/controllers/lesson.controller';
import { LessonRepository } from 'src/modules/lesson/repositories/lesson.repository';
import { LessonService } from 'src/modules/lesson/services/lesson.service';
import { UserSessionModule } from 'src/modules/user-session/user-session.module';
import { UserModule } from 'src/modules/user/user.module';

@Module({
  imports: [CourseModule, UserModule, UserSessionModule],
  providers: [LessonService, LessonRepository],
  controllers: [LessonController],
})
export class LessonModule {}
