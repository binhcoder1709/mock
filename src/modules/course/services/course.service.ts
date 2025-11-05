import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CourseRepository } from '../repositories/course.repository';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { CourseFilterRequestDto } from '../dto/request/course-filter.request.dto';
import { PaginationResponse } from 'src/common/interfaces/response.interface';
import { CourseResponseDto } from '../dto/response/course.response.dto';
import { CreateCourseRequestDto } from '../dto/request/create-course.request.dto';
import { UserRepository } from 'src/modules/user/repositories/user.repository';
import { MESSAGE_KEY } from 'src/locales';
import { UserPlanRepository } from 'src/modules/user-plan/repositories/user-plan.repository';
import { UserCourseRepository } from 'src/modules/user-course/repositories/user-course.repository';

@Injectable()
export class CourseService {
  constructor(
    private readonly courseRepo: CourseRepository,
    private readonly userRepo: UserRepository,
    private readonly userPlanRepo: UserPlanRepository,
    private readonly userCourseRepo: UserCourseRepository,
  ) {}

  async getAllCourses(
    pagination: PaginationDto,
    filter: CourseFilterRequestDto,
  ): Promise<PaginationResponse<CourseResponseDto>> {
    const results = await this.courseRepo.findAllWithPagination(
      pagination.limit,
      pagination.offset,
      filter.search,
    );

    return {
      items: results.items.map((subject) => new CourseResponseDto(subject)),
      limit: results.limit,
      offset: results.offset,
      total: results.total,
      totalPages: results.totalPages,
    };
  }

  async getOwnCourse(
    userId: string,
    pagination: PaginationDto,
    filter: CourseFilterRequestDto,
  ): Promise<PaginationResponse<CourseResponseDto>> {
    const results = await this.courseRepo.findOwnCoursesWithPagination(
      userId,
      pagination.limit,
      pagination.offset,
      filter.search,
    );

    return {
      items: results.items.map((subject) => new CourseResponseDto(subject)),
      limit: results.limit,
      offset: results.offset,
      total: results.total,
      totalPages: results.totalPages,
    };
  }

  async createCourse(
    userId: string,
    doc: CreateCourseRequestDto,
  ): Promise<CourseResponseDto> {
    const findUser = await this.userRepo.findOneById(userId);
    if (!findUser) {
      throw new NotFoundException(MESSAGE_KEY.USER_NOT_FOUND);
    }

    // const findUserPlan = await this.userPlanRepo.findByUserIdRelation(userId);
    // if (!findUserPlan) {
    //   throw new BadRequestException(MESSAGE_KEY.USER_DONT_HAVE_PLAN);
    // }

    // const findCoursesOfUser = await this.userCourseRepo.findByUser(userId);
    // const filterCourseCreatedByUser = findCoursesOfUser.filter(
    //   (item) => item.user === findUser,
    // );

    // if (findUserPlan.courseCountPerMonth <= filterCourseCreatedByUser.length) {
    //   throw new ForbiddenException(MESSAGE_KEY.CREATE_COURSE_LIMIT_EXCEEDED);
    // }

    return await this.courseRepo.createOne({ ...doc, createdBy: findUser });
  }
}
