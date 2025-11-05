import { Module } from '@nestjs/common';
import { UploadController } from 'src/modules/upload/controllers/upload.controller';
import { UploadService } from 'src/modules/upload/services/upload.service';
import { UserSessionModule } from 'src/modules/user-session/user-session.module';
import { UserModule } from 'src/modules/user/user.module';

@Module({
  imports: [UserModule, UserSessionModule],
  providers: [UploadService],
  controllers: [UploadController],
})
export class UploadModule {}
