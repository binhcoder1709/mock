import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUrl } from 'class-validator';

export class CreateLessonVideoRequestDto {
  @IsUrl()
  @ApiProperty()
  videoUrl: string;

  @IsString()
  @ApiProperty()
  lessonId: string;
}
