import { DbName } from 'src/common/constrants';
import { LessonVideo } from 'src/shared/database/mysql/entities/lesson-video.entity';
import { Question } from 'src/shared/database/mysql/entities/question.entity';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from './base.entity';

@Entity({ name: DbName.INTERACTION_QUESTION })
export class InteractionQuestion extends BaseEntity {
  @Column({ type: 'int', name: 'time_in_seconds' })
  timeInSeconds: number;

  @ManyToOne(
    () => LessonVideo,
    (lessonVideo) => lessonVideo.interactionQuestions,
    {
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn({ name: 'lesson_video_id' })
  lessonVideo: LessonVideo;

  @ManyToOne(() => Question, (question) => question.interactionQuestions, {
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'question_id' })
  question: Question;
}
