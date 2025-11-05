import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserSession } from 'src/shared/database/mysql/entities/user-session.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserSessionRepository {
  constructor(
    @InjectRepository(UserSession)
    private readonly UserSessionRepo: Repository<UserSession>,
  ) {}

  async findById(id: string): Promise<UserSession | null> {
    return await this.UserSessionRepo.findOneBy({ id });
  }

  async createOne(doc: Partial<UserSession>): Promise<UserSession> {
    const newUserSession = this.UserSessionRepo.create(doc);
    return await this.UserSessionRepo.save(newUserSession);
  }

  async updateLastLoginDate(id: string, lastLoginAt: Date): Promise<void> {
    await this.UserSessionRepo.update(id, { lastLoginAt });
  }

  async findByUserAgent(
    userId: string,
    ua: string,
  ): Promise<UserSession | null> {
    return await this.UserSessionRepo.findOneBy({
      userAgent: ua,
      user: { id: userId },
    });
  }
}
