import { DbName } from 'src/common/constrants';
import { UserProfile, UserRole, UserStatus } from 'src/common/enums/user.enum';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
} from 'typeorm';
import { BaseEntity } from './base.entity';
import { Conversation } from './conversation.entity';
import { Course } from './course.entity';
import { Order } from './order.entity';
import { UserCourse } from './user-course.entity';
import { UserPlan } from './user-plan.entity';
import { UserSession } from './user-session.entity';

@Entity({ name: DbName.USER })
export class User extends BaseEntity {
  @Column({ type: 'varchar', length: 50, unique: true })
  email: string;

  @Column({ type: 'varchar', name: 'full_name' })
  fullName: string;

  @Column({ type: 'varchar' })
  password: string;

  @Column({ type: 'date', nullable: true })
  dob: Date;

  @Column({ type: 'enum', enum: UserStatus, default: UserStatus.ACTIVE })
  status: UserStatus;

  @Column({ type: 'enum', enum: UserProfile, default: UserProfile.STUDENT })
  profile: UserProfile;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.USER })
  role: UserRole;

  @Column({ type: 'boolean', default: false, name: 'is_verified' })
  isVerified: boolean;

  @Column({ type: 'boolean', default: true, name: 'is_first_login' })
  isFirstLogin: boolean;

  @Column({ type: 'boolean', default: false, name: 'is_reset_password' })
  isResetPassword: boolean;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'created_by' })
  createdBy: User;

  @OneToMany(() => Conversation, (conv) => conv.user)
  conversations: Conversation[];

  @OneToMany(() => UserSession, (userSession) => userSession.user)
  userSessions: UserSession[];

  @OneToMany(() => Course, (course) => course.createdBy, {
    cascade: true,
  })
  courses: Course[];

  @OneToOne(() => UserCourse, (userCourse) => userCourse.user, {
    cascade: true,
  })
  userCourses: UserCourse[];

  @OneToOne(() => UserPlan, (userPlan) => userPlan.user, {
    cascade: true,
  })
  userPlan: UserPlan;

  @OneToMany(() => Order, (order) => order.user, {
    cascade: true,
  })
  orders: Order[];
}
