import { Module } from '@nestjs/common';
import { UserCourseModule } from '../user-course/user-course.module';
import { UserPlanModule } from '../user-plan/user-plan.module';
import { UserSessionModule } from '../user-session/user-session.module';
import { UserModule } from '../user/user.module';
import { AdminCourseController } from './controllers/course.admin.controller';
import { CourseController } from './controllers/course.controller';
import { CourseRepository } from './repositories/course.repository';
import { CourseService } from './services/course.service';

@Module({
  imports: [UserModule, UserSessionModule, UserPlanModule, UserCourseModule],
  providers: [CourseRepository, CourseService],
  controllers: [AdminCourseController, CourseController],
  exports: [CourseRepository],
})
export class CourseModule {}
