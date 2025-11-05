import { Injectable, NotFoundException } from '@nestjs/common';
import { MESSAGE_KEY } from 'src/locales';
import { CourseRepository } from 'src/modules/course/repositories/course.repository';
import { CreateLessonRequestDto } from 'src/modules/lesson/dto/request/create-lesson.request.dto';
import { LessonResponseDto } from 'src/modules/lesson/dto/response/lesson.response.dto';
import { LessonRepository } from 'src/modules/lesson/repositories/lesson.repository';

@Injectable()
export class LessonService {
  constructor(
    private readonly lessonRepository: LessonRepository,
    private readonly courseRepository: CourseRepository,
  ) {}

  async createLesson(doc: CreateLessonRequestDto): Promise<LessonResponseDto> {
    const findCourse = await this.courseRepository.findById(doc.courseId);
    if (!findCourse) {
      throw new NotFoundException(MESSAGE_KEY.COURSE_NOT_FOUND);
    }

    const lesson = await this.lessonRepository.createOne({
      ...doc,
      course: findCourse,
    });

    return new LessonResponseDto(lesson);
  }

  async getLessonById(id: string): Promise<LessonResponseDto> {
    const lesson = await this.lessonRepository.findById(id);
    if (!lesson) {
      throw new NotFoundException(MESSAGE_KEY.LESSON_NOT_FOUND);
    }
    return new LessonResponseDto(lesson);
  }

  async deleteLesson(id: string): Promise<void> {
    const lesson = await this.lessonRepository.findById(id);
    if (!lesson) {
      throw new NotFoundException(MESSAGE_KEY.LESSON_NOT_FOUND);
    }
    await this.lessonRepository.deleteOne(id);
  }
}
