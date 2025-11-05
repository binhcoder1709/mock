import { Module } from '@nestjs/common';
import { UserSessionModule } from '../user-session/user-session.module';
import { AdminUserController } from './controllers/user.admin.controller';
import { UserController } from './controllers/user.controller';
import { UserRepository } from './repositories/user.repository';
import { UserService } from './services/user.service';

@Module({
  imports: [UserSessionModule],
  providers: [UserRepository, UserService],
  controllers: [UserController, AdminUserController],
  exports: [UserRepository],
})
export class UserModule {}
