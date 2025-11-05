import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PaginationResponse } from 'src/common/interfaces/response.interface';
import { Course } from 'src/shared/database/mysql/entities/course.entity';
import { In, Repository } from 'typeorm';

@Injectable()
export class CourseRepository {
  constructor(
    @InjectRepository(Course) private readonly CourseRepo: Repository<Course>,
  ) {}

  async findById(id: string): Promise<Course | null> {
    return await this.CourseRepo.findOneBy({ id });
  }

  async findByIds(ids: string[]): Promise<Course[]> {
    return await this.CourseRepo.find({ where: { id: In(ids) } });
  }

  async createOne(doc: Partial<Course>): Promise<Course> {
    return await this.CourseRepo.save(doc);
  }

  async findAllWithPagination(
    limit: number,
    offset: number,
    search?: string,
  ): Promise<PaginationResponse<Course>> {
    const query = this.CourseRepo.createQueryBuilder('course')
      .skip(offset)
      .take(limit);

    if (search && search.trim() !== '') {
      query.andWhere('course.title LIKE :search', {
        search: `%${search.trim()}%`,
      });
    }

    const [courses, total] = await query.getManyAndCount();

    return {
      items: courses,
      limit,
      offset,
      total,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOwnCoursesWithPagination(
    userId: string,
    limit: number,
    offset: number,
    search?: string,
  ): Promise<PaginationResponse<Course>> {
    const query = this.CourseRepo.createQueryBuilder('course')
      .where(`course.user_id = :userId`, { userId })
      .skip(offset)
      .take(limit);

    if (search && search.trim() !== '') {
      query.andWhere('course.title LIKE :search', {
        search: `%${search.trim()}%`,
      });
    }

    const [courses, total] = await query.getManyAndCount();

    return {
      items: courses,
      limit,
      offset,
      total,
      totalPages: Math.ceil(total / limit),
    };
  }

  async updateAndReturn(
    id: string,
    doc: Partial<Course>,
  ): Promise<Course | null> {
    await this.CourseRepo.update(id, doc);

    return await this.CourseRepo.findOneBy({ id });
  }
}
