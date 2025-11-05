import { ApiProperty } from '@nestjs/swagger';
import { User } from 'src/shared/database/mysql/entities/user.entity';

export class UserResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  fullName: string;

  @ApiProperty()
  dob: Date;

  @ApiProperty()
  isVerified: boolean;

  @ApiProperty()
  isFirstLogin: boolean;

  @ApiProperty()
  isResetPassword: boolean;

  constructor(partial: User) {
    this.id = partial.id;
    this.email = partial.email;
    this.fullName = partial.fullName;
    this.dob = partial.dob;
    this.isFirstLogin = partial.isFirstLogin;
    this.isResetPassword = partial.isResetPassword;
    this.isVerified = partial.isVerified;
  }
}
