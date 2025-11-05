import { ApiProperty } from '@nestjs/swagger';

export class UploadResponseDto {
  @ApiProperty()
  url: string;

  constructor(url: string) {
    this.url = url;
  }
}
