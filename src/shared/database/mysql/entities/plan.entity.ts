import { DbName } from 'src/common/constrants';
import { PlanResetInterval, PlanType } from 'src/common/enums/plan.enum';
import { Column, Entity, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import { UserPlan } from './user-plan.entity';

@Entity({ name: DbName.PLAN })
export class Plan extends BaseEntity {
  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'enum', enum: PlanType })
  type: PlanType;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'int', name: 'max_requests_per_day' })
  maxRequestsPerDay: number;

  @Column({ type: 'int', name: 'max_tokens_per_request' })
  maxTokensPerRequest: number;

  @Column({ type: 'int', name: 'max_file_upload_size' })
  maxFileUploadSize: number;

  @Column({ type: 'int', name: 'max_course_count_per_month' })
  maxCourseCountPerMonth: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  price: number;

  @Column({ type: 'enum', enum: PlanResetInterval, name: 'reset_interval' })
  resetInterval: PlanResetInterval;

  @Column({ type: 'boolean', default: false })
  isActive: boolean;

  @OneToMany(() => UserPlan, (userPlan) => userPlan.plan, {
    cascade: true,
  })
  userPlans: UserPlan[];
}
