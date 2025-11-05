import { InjectQueue } from '@nestjs/bullmq';
import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Queue } from 'bullmq';
import { MailTemplates, QueueName } from 'src/common/constrants';
import { UserRole, UserStatus } from 'src/common/enums/user.enum';
import { ContextUser, ParserAgent } from 'src/common/types/auth.type';
import { comparePassword, hashPassword } from 'src/common/utils/bcrypt.util';
import { MESSAGE_KEY } from 'src/locales';
import { UserSessionRepository } from 'src/modules/user-session/repositories/user-session.repository';
import { UserRepository } from 'src/modules/user/repositories/user.repository';
import { RedisService } from 'src/shared/providers/redis/redis.service';
import { LoginRequestDto } from '../dtos/request/login.request.dto';
import { RefreshTokenRequestDto } from '../dtos/request/refresh-token.request.dto';
import { RegisterRequestDto } from '../dtos/request/register.request.dto';
import { LoginResponseDto } from '../dtos/response/login.response.dto';
import { RefreshTokenResponseDto } from '../dtos/response/refresh-token.response.dto';
import { RegisterResponseDto } from '../dtos/response/register.response.dto';
// import { RegisterRequestDto } from '../dtos/request/register.request.dto';
// import { UserResponseDto } from 'src/modules/users/application/dtos/response/user.response.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userRepo: UserRepository,
    private readonly redisService: RedisService,
    private readonly userSessionRepo: UserSessionRepository,
    @InjectQueue(QueueName.MAIL) private readonly MailQueue: Queue,
  ) {}

  async login(
    doc: LoginRequestDto,
    userAgent: ParserAgent,
  ): Promise<LoginResponseDto> {
    const checkUser = await this.userRepo.findOneByEmail(doc.email);
    if (!checkUser) {
      throw new UnauthorizedException(MESSAGE_KEY.INVALID_LOGIN_CREDENTIALS);
    }

    const comparePwd = comparePassword(doc.password, checkUser.password);

    if (!comparePwd) {
      throw new UnauthorizedException(MESSAGE_KEY.INVALID_LOGIN_CREDENTIALS);
    }

    if (checkUser.status === UserStatus.BLOCKED) {
      throw new UnauthorizedException(MESSAGE_KEY.ACCOUNT_BLOCKED);
    }

    if (checkUser.isVerified === false) {
      throw new UnauthorizedException(MESSAGE_KEY.ACCOUNT_NOT_VERIFIED);
    }

    const payload: ContextUser = {
      id: checkUser.id,
      email: checkUser.email,
      profile: checkUser.role,
    };

    const accessToken = this.generateAccessToken(payload);
    const refreshToken = this.generateRefreshToken(payload);

    let agent = await this.userSessionRepo.findByUserAgent(
      checkUser.id,
      userAgent.ua,
    );

    if (!agent) {
      agent = await this.userSessionRepo.createOne({
        browser: userAgent.browser,
        browserVersion: userAgent.browserVersion,
        deviceType: userAgent.deviceType,
        deviceModel: userAgent.deviceModel,
        osVersion: userAgent.osVersion,
        os: userAgent.os,
        userAgent: userAgent.ua,
        ipAddress: userAgent.ip,
        lastLoginAt: new Date(),
        user: checkUser,
      });
    }

    await this.userSessionRepo.updateLastLoginDate(agent.id, new Date());

    await Promise.all([
      this.redisService.setKey(
        `AT:${checkUser.id}:${agent.id}`,
        accessToken,
        process.env.ENV === 'production'
          ? Number(process.env.JWT_ACCESS_KEY_EXPIRATION)
          : 86400,
      ),
      this.redisService.setKey(
        `RT:${checkUser.id}:${agent.id}`,
        refreshToken,
        process.env.ENV === 'production'
          ? Number(process.env.JWT_REFRESH_KEY_EXPIRATION)
          : 604800,
      ),
    ]);

    return new LoginResponseDto(accessToken, refreshToken);
  }

  async register(body: RegisterRequestDto): Promise<RegisterResponseDto> {
    const findUser = await this.userRepo.findOneByEmail(body.email);
    if (findUser) {
      throw new ConflictException(MESSAGE_KEY.USER_ALREADY_EXISTED);
    }

    const newUser = await this.userRepo.createOne({
      email: body.email,
      fullName: body.fullName,
      password: hashPassword(body.password),
      role: UserRole.USER,
    });

    await this.MailQueue.add('sendMailWelcome', {
      to: newUser.email,
      subject: 'Welcome to Cognilearn.AI',
      template: MailTemplates.WELCOME_EMAIL,
      data: {},
    });

    return new RegisterResponseDto(newUser);
  }

  async refreshToken(
    doc: RefreshTokenRequestDto,
  ): Promise<RefreshTokenResponseDto> {
    try {
      const verfiedToken = await this.jwtService.verifyAsync<ContextUser>(
        doc.refreshToken,
        {
          secret: process.env.JWT_REFRESH_SECRET_KEY,
        },
      );
      const user = await this.userRepo.findOneById(verfiedToken.id);
      if (!verfiedToken || !user || user.status !== UserStatus.ACTIVE) {
        throw new UnauthorizedException(MESSAGE_KEY.INVALID_REFRESH_TOKEN);
      }

      const payload: ContextUser = {
        id: user.id,
        email: user.email,
        profile: user.role,
      };

      const newAccessToken = this.generateAccessToken(payload);

      return new RefreshTokenResponseDto(newAccessToken);
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }

      throw new InternalServerErrorException(MESSAGE_KEY.INTERNAL_SERVER_ERROR);
    }
  }

  // async sendConfirmEmail(email: string): Promise<void> {}

  async logout(userId: string, ua: string): Promise<void> {
    const findAgent = await this.userSessionRepo.findByUserAgent(userId, ua);
    if (!findAgent) {
      throw new UnauthorizedException(MESSAGE_KEY.INVALID_USER_AGENT);
    }

    await Promise.all([
      this.redisService.deleteKey(`AT:${userId}:${findAgent.id}`),
      this.redisService.deleteKey(`RT:${userId}:${findAgent.id}`),
    ]);
  }

  private generateAccessToken(payload: ContextUser): string {
    const accessToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_ACCESS_SECRET_KEY,
      expiresIn:
        process.env.ENV === 'production'
          ? process.env.JWT_ACCESS_KEY_EXPIRATION
          : '1d',
    });

    return accessToken;
  }

  private generateRefreshToken(payload: ContextUser): string {
    const accessToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_SECRET_KEY,
      expiresIn:
        process.env.ENV === 'production'
          ? process.env.JWT_REFRESH_KEY_EXPIRATION
          : '30d',
    });

    return accessToken;
  }
}
