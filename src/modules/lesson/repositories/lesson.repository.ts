import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Lesson } from 'src/shared/database/mysql/entities/lesson.entity';
import { Repository } from 'typeorm';

@Injectable()
export class LessonRepository {
  constructor(
    @InjectRepository(Lesson) private readonly lessonRepo: Repository<Lesson>,
  ) {}

  async findAllWithPagination(
    limit: number,
    offset: number,
    search?: string,
  ): Promise<{ data: Lesson[]; total: number }> {
    const query = this.lessonRepo.createQueryBuilder('lesson');

    if (search) {
      query.where(`lesson.title LIKE :search`, {
        search: `%${search}%`,
      });
    }

    query.skip(offset).take(limit);

    const [lessons, total] = await query.getManyAndCount();

    return { data: lessons, total };
  }

  async createOne(doc: Partial<Lesson>): Promise<Lesson> {
    return await this.lessonRepo.save(doc);
  }

  async findById(id: string): Promise<Lesson | null> {
    return await this.lessonRepo.findOne({ where: { id } });
  }

  async deleteOne(id: string): Promise<void> {
    await this.lessonRepo.delete(id);
  }
}
