import { ApiProperty } from '@nestjs/swagger';
import { User } from 'src/shared/database/mysql/entities/user.entity';

export class RegisterResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  fullName: string;

  @ApiProperty()
  email: string;

  constructor(partial: User) {
    this.id = partial.id;
    this.fullName = partial.fullName;
    this.email = partial.email;
  }
}
