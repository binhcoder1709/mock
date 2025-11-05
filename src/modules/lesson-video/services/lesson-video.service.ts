import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { LessonType } from 'src/common/enums/lesson.enum';
import { MESSAGE_KEY } from 'src/locales';
import { CreateLessonVideoRequestDto } from 'src/modules/lesson-video/dto/request/create-lesson-video.request.dto';
import { LessonVideoResponseDto } from 'src/modules/lesson-video/dto/response/lesson-video.response.dto';
import { LessonVideoRepository } from 'src/modules/lesson-video/repositories/lesson-video.repository';
import { LessonRepository } from 'src/modules/lesson/repositories/lesson.repository';

@Injectable()
export class LessonVideoService {
  constructor(
    private readonly lessonVideoRepo: LessonVideoRepository,
    private readonly lessonRepo: LessonRepository,
  ) {}

  async createLessonVideo(
    doc: CreateLessonVideoRequestDto,
  ): Promise<LessonVideoResponseDto> {
    const lesson = await this.lessonRepo.findById(doc.lessonId);
    if (!lesson) {
      throw new NotFoundException(MESSAGE_KEY.LESSON_NOT_FOUND);
    }
    if (lesson.type !== LessonType.VIDEO) {
      throw new BadRequestException(MESSAGE_KEY.LESSON_TYPE_INVALID);
    }

    const lessonVideo = await this.lessonVideoRepo.createOne(doc);
    return new LessonVideoResponseDto(lessonVideo);
  }
}
