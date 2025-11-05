import { DbName } from 'src/common/constrants';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Course } from './course.entity';
import { User } from './user.entity';

@Entity({ name: DbName.USER_COURSE })
export class UserCourse extends BaseEntity {
  @ManyToOne(() => User, (user) => user.userCourses, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Course, (course) => course.userCourses, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'course_id' })
  course: Course;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  progress: number;
}
