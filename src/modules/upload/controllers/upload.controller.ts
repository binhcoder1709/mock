import {
  BadRequestException,
  Controller,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ApiSuccessResponse } from 'src/common/decorators/swagger.decorator';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { MESSAGE_KEY } from 'src/locales';
import { UploadResponseDto } from 'src/modules/upload/dto/response/upload.response.dto';
import { UploadService } from 'src/modules/upload/services/upload.service';

@Controller('/upload')
@UseGuards(AuthGuard)
@ApiTags('Upload')
@ApiBearerAuth()
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post('/video')
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: 20 * 1024 * 1024 },
      fileFilter: (_, file, cb) => {
        if (file.mimetype.startsWith('video/')) {
          cb(null, true);
        } else {
          cb(new BadRequestException(MESSAGE_KEY.INVALID_FILE_TYPE), false);
        }
      },
    }),
  )
  @ApiOperation({ summary: 'Upload video' })
  @ApiSuccessResponse({ type: UploadResponseDto })
  async uploadVideo(
    @UploadedFile() file: Express.Multer.File,
  ): Promise<UploadResponseDto> {
    return await this.uploadService.uploadVideo(file);
  }

  @Post('/image')
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: 2 * 1024 * 1024 },
      fileFilter: (_, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
          cb(null, true);
        } else {
          cb(new BadRequestException(MESSAGE_KEY.INVALID_FILE_TYPE), false);
        }
      },
    }),
  )
  @ApiOperation({ summary: 'Upload image' })
  @ApiSuccessResponse({ type: UploadResponseDto })
  async uploadImage(
    @UploadedFile() file: Express.Multer.File,
  ): Promise<UploadResponseDto> {
    return await this.uploadService.uploadImage(file);
  }
}
