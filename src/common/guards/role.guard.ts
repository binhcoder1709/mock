import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { UserRepository } from 'src/modules/user/repositories/user.repository';
import { User } from 'src/shared/database/mysql/entities/user.entity';
import { ROLE_KEY } from '../decorators/role.decorator';
import { UserRole } from '../enums/user.enum';

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly userRepo: UserRepository,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(
      ROLE_KEY,
      [context.getHandler(), context.getClass()],
    );

    const request = context.switchToHttp().getRequest<Request>();
    const user = request.user;

    const findUser = (await this.userRepo.findOneById(user.id)) as User;

    if (!findUser.role) {
      throw new ForbiddenException('sv_err_no_user_role');
    }

    if (findUser.role === UserRole.ADMIN) {
      return true;
    }

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    if (!requiredRoles.includes(findUser.role)) {
      throw new ForbiddenException('sv_err_forbidden_role');
    }

    return true;
  }
}
