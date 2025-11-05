import { Injectable } from '@nestjs/common';
import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';

@Injectable()
export class CloudinaryService {
  constructor() {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
  }

  async uploadVideo(file: Express.Multer.File): Promise<UploadApiResponse> {
    if (!file || !file.buffer) {
      throw new Error(
        'File buffer is missing. Did you configure Multer memoryStorage?',
      );
    }

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_chunked_stream(
        {
          resource_type: 'video',
          chunk_size: 6_000_000,
          folder: 'videos',
        },
        (error, result) => {
          if (error instanceof Error) return reject(error);
          resolve(result as UploadApiResponse);
        },
      );

      uploadStream.end(file.buffer);
    });
  }

  async uploadImage(file: Express.Multer.File): Promise<UploadApiResponse> {
    if (!file || !file.buffer) {
      throw new Error(
        'File buffer is missing. Did you configure Multer memoryStorage?',
      );
    }

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          resource_type: 'image',
          folder: 'images',
        },
        (error, result) => {
          if (error instanceof Error) return reject(error);
          resolve(result as UploadApiResponse);
        },
      );

      uploadStream.end(file.buffer);
    });
  }
}
