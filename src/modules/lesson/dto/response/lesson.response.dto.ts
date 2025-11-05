import { ApiProperty } from '@nestjs/swagger';
import { Lesson } from 'src/shared/database/mysql/entities/lesson.entity';

export class LessonResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  type: string;

  constructor(partial: Lesson) {
    this.id = partial.id;
    this.title = partial.title;
    this.type = partial.type;
  }
}
