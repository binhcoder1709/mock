import { DbName } from 'src/common/constrants';
import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseEntity } from './base.entity';
import { User } from './user.entity';

@Entity({ name: DbName.USER_SESSION })
export class UserSession extends BaseEntity {
  @Column({ type: 'varchar' })
  browser: string;

  @Column({ type: 'varchar', name: 'browser_version' })
  browserVersion: string;

  @Column({ type: 'varchar', name: 'device_type' })
  deviceType: string;

  @Column({ type: 'varchar', name: 'device_model' })
  deviceModel: string;

  @Column({ type: 'varchar' })
  os: string;

  @Column({ type: 'varchar', name: 'os_version' })
  osVersion: string;

  @Column({ type: 'varchar', name: 'user_agent' })
  userAgent: string;

  @Column({ type: 'varchar', name: 'ip_address' })
  ipAddress: string;

  @Column({
    type: 'datetime',
    default: () => 'current_timestamp',
    name: 'last_login_at',
  })
  lastLoginAt: Date;

  @ManyToOne(() => User, (user) => user.userSessions)
  user: User;
}
