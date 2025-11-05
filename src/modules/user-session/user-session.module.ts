import { Module } from '@nestjs/common';
import { UserSessionRepository } from './repositories/user-session.repository';

@Module({
  providers: [UserSessionRepository],
  exports: [UserSessionRepository],
})
export class UserSessionModule {}
