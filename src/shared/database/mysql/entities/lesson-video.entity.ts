import { DbName } from 'src/common/constrants';
import { InteractionQuestion } from 'src/shared/database/mysql/entities/interaction-question.entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Lesson } from './lesson.entity';

@Entity({ name: DbName.LESSON_VIDEO })
export class LessonVideo extends BaseEntity {
  @Column({ type: 'text', name: 'video_url' })
  videoUrl: string;

  @ManyToOne(() => Lesson, (lesson) => lesson.lessonVideos, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'lesson_id' })
  lesson: Lesson;

  @OneToMany(() => InteractionQuestion, (iq) => iq.lessonVideo, {
    cascade: true,
  })
  interactionQuestions: InteractionQuestion[];
}
