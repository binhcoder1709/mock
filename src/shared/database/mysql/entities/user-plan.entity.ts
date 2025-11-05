import { DbName } from 'src/common/constrants';
import { Column, Entity, JoinColumn, ManyToOne, OneToOne } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Plan } from './plan.entity';
import { User } from './user.entity';

@Entity({ name: DbName.USER_PLAN })
export class UserPlan extends BaseEntity {
  @OneToOne(() => User, (user) => user.userPlan, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Plan, (plan) => plan.userPlans, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'plan_id' })
  plan: Plan;

  @Column({
    type: 'datetime',
    default: () => 'current_timestamp',
    name: 'start_date',
  })
  startDate: Date;

  @Column({ type: 'datetime', name: 'end_date' })
  endDate: Date;

  @Column({ type: 'int', name: 'request_count_today', default: 0 })
  requestCountToday: number;

  @Column({ type: 'int', default: 0, name: 'course_count_per_month' })
  courseCountPerMonth: number;
}
