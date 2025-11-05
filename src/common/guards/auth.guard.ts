import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { JwtService } from '@nestjs/jwt';
import { ContextUser } from '../types/auth.type';
import { extractBearerToken } from '../utils/extract-token.util';
import { UserStatus } from '../enums/user.enum';
import { UserRepository } from 'src/modules/user/repositories/user.repository';
import { UserSessionRepository } from 'src/modules/user-session/repositories/user-session.repository';
import { UAParser } from 'ua-parser-js';
import { MESSAGE_KEY } from 'src/locales';
import { RedisService } from 'src/shared/providers/redis/redis.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userRepo: UserRepository,
    private readonly userSessionRepo: UserSessionRepository,
    private readonly redisService: RedisService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const token = this.getTokenFromHeader(request);
    const ua = this.getAgent(request);
    const verifyTokenUser = await this.verifyToken(token);
    await this.checkTokenWhiteList(verifyTokenUser.id, ua, token);

    await this.validateUser(verifyTokenUser);

    request.user = verifyTokenUser;
    return true;
  }

  private getTokenFromHeader(request: Request): string {
    const authHeader = request.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      throw new UnauthorizedException('sv_err_token_not_found');
    }
    return extractBearerToken(authHeader);
  }

  private getAgent(request: Request): string {
    const parser = new UAParser(request.headers['user-agent']);
    const result = parser.getResult();

    return result.ua;
  }

  private async checkTokenWhiteList(
    userId: string,
    ua: string,
    token: string,
  ): Promise<boolean> {
    const findUserSession = await this.userSessionRepo.findByUserAgent(
      userId,
      ua,
    );
    if (!findUserSession) {
      throw new UnauthorizedException(MESSAGE_KEY.INVALID_USER_AGENT);
    }

    const findToken = await this.redisService.getKey(
      `AT:${userId}:${findUserSession.id}`,
    );

    if (!findToken || findToken !== token) {
      throw new UnauthorizedException('sv_err_token_invalid');
    }

    return true;
  }

  private async verifyToken(token: string): Promise<ContextUser> {
    try {
      return await this.jwtService.verifyAsync<ContextUser>(token, {
        secret: process.env.JWT_ACCESS_SECRET_KEY,
      });
    } catch (error) {
      if (error instanceof Error) {
        switch (error.name) {
          case 'TokenExpiredError':
            throw new UnauthorizedException('sv_err_token_expired');
          case 'JsonWebTokenError':
            throw new UnauthorizedException('sv_err_token_invalid');
          default:
            throw new UnauthorizedException('sv_err_authentication_failed');
        }
      }

      throw new UnauthorizedException('sv_err_authentication_failed');
    }
  }

  private async validateUser(payload: ContextUser): Promise<void> {
    const user = await this.userRepo.findOneById(payload.id);

    if (!user || user.email !== payload.email) {
      throw new UnauthorizedException('sv_err_user_not_found');
    }

    if (user.status === UserStatus.BLOCKED) {
      throw new UnauthorizedException('sv_err_user_has_been_blocked');
    }
  }
}
