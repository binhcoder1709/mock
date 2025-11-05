import { ApiProperty } from '@nestjs/swagger';
import { UserResponseDto } from 'src/modules/user/dtos/response/user.response.dto';
import { Course } from 'src/shared/database/mysql/entities/course.entity';

export class CourseResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  description: string;

  @ApiProperty()
  price: number;

  @ApiProperty()
  createdBy: UserResponseDto;

  constructor(partial: Course) {
    this.createdBy = partial.createdBy;
    this.id = partial.id;
    this.title = partial.title;
    this.description = partial.description;
    this.price = partial.price;
  }
}
