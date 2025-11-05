import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { LessonVideoModule } from 'src/modules/lesson-video/lesson-video.module';
import { LessonModule } from 'src/modules/lesson/lesson.module';
import { UploadModule } from 'src/modules/upload/upload.module';
import { MysqlModule } from 'src/shared/database/mysql/mysql.module';
import { CloudinaryModule } from 'src/shared/providers/cloudinary/cloudinary.module';
import { QueueModule } from 'src/shared/providers/queue/queue.module';
import { RedisModule } from 'src/shared/providers/redis/redis.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { CourseModule } from './modules/course/course.module';
import { PaymentModule } from './modules/payment/payment.module';
import { PlanModule } from './modules/plan/plan.module';
import { UserModule } from './modules/user/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: '.env', isGlobal: true }),
    JwtModule.register({ global: true }),
    MysqlModule,
    QueueModule,
    RedisModule,
    CloudinaryModule,
    UserModule,
    AuthModule,
    PaymentModule,
    PlanModule,
    CourseModule,
    UploadModule,
    LessonModule,
    LessonVideoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
