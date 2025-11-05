import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserCourse } from 'src/shared/database/mysql/entities/user-course.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserCourseRepository {
  constructor(
    @InjectRepository(UserCourse)
    private readonly UserCourseRepo: Repository<UserCourse>,
  ) {}

  async findByUser(userId: string): Promise<UserCourse[]> {
    return await this.UserCourseRepo.findBy({ user: { id: userId } });
  }
}
