import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsString } from 'class-validator';
import { LessonType } from 'src/common/enums/lesson.enum';

export class CreateLessonRequestDto {
  @IsString()
  @ApiProperty()
  title: string;

  @IsEnum(LessonType)
  @ApiProperty({ enum: LessonType })
  type: LessonType;

  @IsString()
  @ApiProperty()
  courseId: string;
}
