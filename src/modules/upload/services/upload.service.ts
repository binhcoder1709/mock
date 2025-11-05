import { BadRequestException, Injectable } from '@nestjs/common';
import { MESSAGE_KEY } from 'src/locales';
import { UploadResponseDto } from 'src/modules/upload/dto/response/upload.response.dto';
import { CloudinaryService } from 'src/shared/providers/cloudinary/cloudinary.service';

@Injectable()
export class UploadService {
  constructor(private readonly cloudinaryService: CloudinaryService) {}

  async uploadVideo(file: Express.Multer.File): Promise<UploadResponseDto> {
    if (!file) {
      throw new BadRequestException(MESSAGE_KEY.MISSING_FILE);
    }

    try {
      const result = await this.cloudinaryService.uploadVideo(file);

      return new UploadResponseDto(result.url);
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }

      throw error;
    }
  }

  async uploadImage(file: Express.Multer.File): Promise<UploadResponseDto> {
    if (!file) {
      throw new BadRequestException(MESSAGE_KEY.MISSING_FILE);
    }

    try {
      const result = await this.cloudinaryService.uploadImage(file);

      return new UploadResponseDto(result.url);
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }

      throw error;
    }
  }
}
