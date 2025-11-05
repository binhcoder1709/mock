import { DbName } from 'src/common/constrants';
import { ConversationStatus } from 'src/common/enums/conversation.enum';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Message } from './message.entity';
import { User } from './user.entity';

@Entity({ name: DbName.CONVERSATION })
export class Conversation extends BaseEntity {
  @Column({ type: 'varchar', default: 'New chat' })
  title: string;

  @Column({ type: 'datetime', name: 'started_at' })
  startedAt: Date;

  @Column({ type: 'datetime', nullable: true, name: 'ended_at' })
  endedAt: Date;

  @Column({
    type: 'enum',
    enum: ConversationStatus,
    default: ConversationStatus.IN_PROGRESS,
  })
  status: ConversationStatus;

  @ManyToOne(() => User, (user) => user.conversations)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => Message, (msg) => msg.conversation, {
    cascade: true,
  })
  messages: Message[];
}
