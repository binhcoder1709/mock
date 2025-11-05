import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { UserStatus } from 'src/common/enums/user.enum';
import { PaginationResponse } from 'src/common/interfaces/response.interface';
import { comparePassword, hashPassword } from 'src/common/utils/bcrypt.util';
import { generateSecurePassword } from 'src/common/utils/password.util';
import { MESSAGE_KEY } from 'src/locales';
import { User } from 'src/shared/database/mysql/entities/user.entity';
import { CreateUserRequestDto } from '../dtos/request/create-user.request.dto';
import { FilterUserRequestDto } from '../dtos/request/filter.request.dto';
import { UpdatePasswordRequestDto } from '../dtos/request/update-password.request.dto';
import { UpdateUserRequestDto } from '../dtos/request/update-user.request.dto';
import { UserResponseDto } from '../dtos/response/user.response.dto';
import { UserRepository } from '../repositories/user.repository';

@Injectable()
export class UserService {
  constructor(private readonly userRepo: UserRepository) {}

  async getAllUsers(
    pagination: PaginationDto,
    filter: FilterUserRequestDto,
  ): Promise<PaginationResponse<UserResponseDto>> {
    const results = await this.userRepo.findAllWithPagination(
      pagination.limit,
      pagination.offset,
      filter.search,
    );

    return {
      items: results.data.map((item) => new UserResponseDto(item)),
      limit: pagination.limit,
      offset: pagination.offset,
      total: results.total,
      totalPages: Math.ceil(results.total / pagination.limit),
    };
  }

  async getUserById(id: string): Promise<UserResponseDto> {
    const findUser = await this.userRepo.findOneById(id);
    if (!findUser) {
      throw new NotFoundException(MESSAGE_KEY.USER_NOT_FOUND);
    }

    return new UserResponseDto(findUser);
  }

  async getUserProfile(id: string): Promise<UserResponseDto> {
    const findUser = await this.userRepo.findOneById(id);
    if (!findUser) {
      throw new NotFoundException(MESSAGE_KEY.USER_NOT_FOUND);
    }

    return new UserResponseDto(findUser);
  }

  async createUser(
    userId: string,
    doc: CreateUserRequestDto,
  ): Promise<UserResponseDto> {
    const findUser = (await this.userRepo.findOneById(userId)) as User;

    const newUser = await this.userRepo.createOne({
      email: doc.email,
      fullName: doc.fullName,
      password: hashPassword(generateSecurePassword()),
      createdBy: findUser,
    });

    return new UserResponseDto(newUser);
  }

  async updateProfile(
    id: string,
    doc: UpdateUserRequestDto,
  ): Promise<UserResponseDto> {
    const findUser = await this.userRepo.findOneById(id);
    if (!findUser) {
      throw new NotFoundException(MESSAGE_KEY.USER_NOT_FOUND);
    }

    const updatedUser = await this.userRepo.updateAndReturn(id, doc);
    if (!updatedUser) {
      throw new InternalServerErrorException(MESSAGE_KEY.INTERNAL_SERVER_ERROR);
    }

    return new UserResponseDto(updatedUser);
  }

  async blockUser(id: string): Promise<void> {
    const findUser = await this.userRepo.findOneById(id);
    if (!findUser) {
      throw new NotFoundException(MESSAGE_KEY.USER_NOT_FOUND);
    }

    await this.userRepo.updateStatus(id, UserStatus.BLOCKED);
  }

  async activateUser(id: string): Promise<void> {
    const findUser = await this.userRepo.findOneById(id);
    if (!findUser) {
      throw new NotFoundException(MESSAGE_KEY.USER_NOT_FOUND);
    }

    await this.userRepo.updateStatus(id, UserStatus.ACTIVE);
  }

  async updatePassword(
    id: string,
    doc: UpdatePasswordRequestDto,
  ): Promise<void> {
    const findUser = await this.userRepo.findOneById(id);
    if (!findUser) {
      throw new NotFoundException(MESSAGE_KEY.USER_NOT_FOUND);
    }

    const checkCurrentPassword = comparePassword(
      doc.currentPassword,
      findUser.password,
    );
    if (!checkCurrentPassword) {
      throw new BadRequestException(MESSAGE_KEY.INVALID_PASSWORD);
    }

    const hashNewPassword = hashPassword(doc.newPassword);

    await this.userRepo.updatePassword(id, hashNewPassword);
  }

  async resetPassword(id: string): Promise<void> {
    const findUser = await this.userRepo.findOneById(id);
    if (!findUser) {
      throw new NotFoundException(MESSAGE_KEY.USER_NOT_FOUND);
    }

    const newPassword = hashPassword(generateSecurePassword());

    await this.userRepo.resetPassword(id, newPassword);
  }
}
