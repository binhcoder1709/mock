import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DbName } from 'src/common/constrants';
import { UserStatus } from 'src/common/enums/user.enum';
import { User } from 'src/shared/database/mysql/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(User) private readonly UserRepo: Repository<User>,
  ) {}

  async findAllWithPagination(
    limit: number,
    offset: number,
    search?: string,
  ): Promise<{ data: User[]; total: number }> {
    const query = this.UserRepo.createQueryBuilder(DbName.USER);

    if (search) {
      query.where(
        `${DbName.USER}.fullName LIKE :search OR ${DbName.USER}.email LIKE :search`,
        {
          search: `%${search}%`,
        },
      );
    }

    query.skip(offset).take(limit);

    const [users, total] = await query.getManyAndCount();

    return { data: users, total };
  }

  async findOneById(id: string): Promise<User | null> {
    return await this.UserRepo.findOneBy({ id });
  }

  async findOneByEmail(email: string): Promise<User | null> {
    return await this.UserRepo.findOneBy({ email });
  }

  async createOne(doc: Partial<User>): Promise<User> {
    return await this.UserRepo.save(doc);
  }

  async updateAndReturn(id: string, doc: Partial<User>): Promise<User | null> {
    await this.UserRepo.update(id, doc);

    return await this.UserRepo.findOneBy({ id });
  }

  async updateStatus(id: string, status: UserStatus): Promise<void> {
    await this.UserRepo.update(id, { status });
  }

  async updatePassword(id: string, password: string): Promise<void> {
    await this.UserRepo.update(id, { password });
  }

  async resetPassword(id: string, password: string): Promise<void> {
    await this.UserRepo.update(id, { password, isResetPassword: true });
  }
}
