import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessonVideo } from 'src/shared/database/mysql/entities/lesson-video.entity';
import { Repository } from 'typeorm';

@Injectable()
export class LessonVideoRepository {
  constructor(
    @InjectRepository(LessonVideo)
    private readonly lessonVideoRepo: Repository<LessonVideo>,
  ) {}

  async createOne(doc: Partial<LessonVideo>): Promise<LessonVideo> {
    return await this.lessonVideoRepo.save(doc);
  }
}
