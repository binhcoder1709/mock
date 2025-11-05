import * as dotenv from 'dotenv';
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
import { DataSource } from 'typeorm';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT ?? '3306', 10),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [
    User,
    Conversation,
    Message,
    UserSession,
    Course,
    Lesson,
    LessonVideo,
    InteractionQuestion,
    Plan,
    UserPlan,
    Order,
    OrderDetail,
    UserCourse,
    Question,
  ],
  migrations: [__dirname + '/migrations/*.{ts,js}'],
  synchronize: true,
  logging: false,
  timezone: '+07:00',
});
