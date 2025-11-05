import { DbName } from 'src/common/constrants';
import { MessageSender, MessageType } from 'src/common/enums/message.enum';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Conversation } from './conversation.entity';

@Entity({ name: DbName.MESSAGE })
export class Message extends BaseEntity {
  @Column({ type: 'enum', enum: MessageSender })
  sender: MessageSender;

  @Column({ type: 'text', name: 'message_text' })
  messageText: string;

  @Column({ type: 'enum', enum: MessageType, name: 'message_type' })
  messageType: MessageType;

  @ManyToOne(() => Conversation, (conv) => conv.messages, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'conversation_id' })
  conversation: Conversation;
}
