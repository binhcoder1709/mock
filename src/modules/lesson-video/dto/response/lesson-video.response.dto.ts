import { ApiProperty } from '@nestjs/swagger';
import { LessonVideo } from 'src/shared/database/mysql/entities/lesson-video.entity';

export class LessonVideoResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  videoUrl: string;

  constructor(partial: LessonVideo) {
    this.id = partial.id;
    this.videoUrl = partial.videoUrl;
  }
}
