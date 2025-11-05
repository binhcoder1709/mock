import { DbName } from 'src/common/constrants';
import { LessonType } from 'src/common/enums/lesson.enum';
import { Course } from 'src/shared/database/mysql/entities/course.entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import { LessonVideo } from './lesson-video.entity';

@Entity({ name: DbName.LESSON })
export class Lesson extends BaseEntity {
  @Column({ type: 'varchar' })
  title: string;

  @Column({ type: 'enum', enum: LessonType })
  type: LessonType;

  @ManyToOne(() => Course, (course) => course.lessons, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'course_id' })
  course: Course;

  @OneToMany(() => LessonVideo, (video) => video.lesson, {
    cascade: true,
  })
  lessonVideos: LessonVideo[];
}
