import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppDataSource } from 'src/config/data-source.config';
import { Answer } from 'src/shared/database/mysql/entities/answer.entity';
import { Conversation } from 'src/shared/database/mysql/entities/conversation.entity';
import { Course } from 'src/shared/database/mysql/entities/course.entity';
import { InteractionQuestion } from 'src/shared/database/mysql/entities/interaction-question.entity';
import { LessonVideo } from 'src/shared/database/mysql/entities/lesson-video.entity';
import { Lesson } from 'src/shared/database/mysql/entities/lesson.entity';
import { Message } from 'src/shared/database/mysql/entities/message.entity';
import { OrderDetail } from 'src/shared/database/mysql/entities/order-detail.entity';
import { Order } from 'src/shared/database/mysql/entities/order.entity';
import { Plan } from 'src/shared/database/mysql/entities/plan.entity';
import { Question } from 'src/shared/database/mysql/entities/question.entity';
import { UserCourse } from 'src/shared/database/mysql/entities/user-course.entity';
import { UserPlan } from 'src/shared/database/mysql/entities/user-plan.entity';
import { UserSession } from 'src/shared/database/mysql/entities/user-session.entity';
import { User } from 'src/shared/database/mysql/entities/user.entity';

@Global()
@Module({
  imports: [
    TypeOrmModule.forRoot(AppDataSource.options),
    TypeOrmModule.forFeature([
      User,
      InteractionQuestion,
      Lesson,
      LessonVideo,
      Answer,
      Question,
      Course,
      Plan,
      UserPlan,
      UserCourse,
      UserSession,
      Order,
      OrderDetail,
      Message,
      Conversation,
    ]),
  ],
  exports: [TypeOrmModule],
})
export class MysqlModule {}
