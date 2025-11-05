import { Module } from '@nestjs/common';
import { UserCourseRepository } from './repositories/user-course.repository';

@Module({
  providers: [UserCourseRepository],
  exports: [UserCourseRepository],
})
export class UserCourseModule {}
