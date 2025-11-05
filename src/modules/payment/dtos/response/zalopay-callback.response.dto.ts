import { ApiProperty } from '@nestjs/swagger';

export class ZaloPayCallbackResponseDto {
  @ApiProperty()
  return_code: number;

  @ApiProperty()
  return_message: string;

  constructor(partial: { return_code: number; return_message: string }) {
    this.return_code = partial.return_code;
    this.return_message = partial.return_message;
  }
}
