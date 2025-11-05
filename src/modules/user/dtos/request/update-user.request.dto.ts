import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsString } from 'class-validator';

export class UpdateUserRequestDto {
  @IsString()
  @ApiProperty()
  fullName: string;

  @IsDate()
  @Type(() => Date)
  @ApiProperty({ type: Date })
  dob: Date;
}
