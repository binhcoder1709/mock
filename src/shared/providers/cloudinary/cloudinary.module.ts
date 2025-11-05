import { Global, Module } from '@nestjs/common';
import { CloudinaryService } from 'src/shared/providers/cloudinary/cloudinary.service';

@Global()
@Module({
  providers: [CloudinaryService],
  exports: [CloudinaryService],
})
export class CloudinaryModule {}
