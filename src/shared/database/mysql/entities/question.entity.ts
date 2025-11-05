import { DbName } from 'src/common/constrants';
import { InteractionQuestion } from 'src/shared/database/mysql/entities/interaction-question.entity';
import { Entity, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';

@Entity({ name: DbName.QUESTION })
export class Question extends BaseEntity {
  @OneToMany(() => InteractionQuestion, (iq) => iq.question, {
    cascade: true,
  })
  interactionQuestions: InteractionQuestion[];
}
