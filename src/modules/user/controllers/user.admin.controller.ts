import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserService } from '../services/user.service';
import {
  ApiSuccessPaginatedResponse,
  ApiSuccessResponse,
} from 'src/common/decorators/swagger.decorator';
import { UserResponseDto } from '../dtos/response/user.response.dto';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { CreateUserRequestDto } from '../dtos/request/create-user.request.dto';
import { Request } from 'express';
import { BooleanResponse } from 'src/common/interfaces/response.interface';
import { NoContentResponse } from 'src/common/interceptors/no-content-response.interceptor';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { FilterUserRequestDto } from '../dtos/request/filter.request.dto';

@Controller('/admin/users')
@UseGuards(AuthGuard)
@ApiTags('User')
@ApiBearerAuth()
export class AdminUserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  @ApiSuccessPaginatedResponse({ type: UserResponseDto, isArray: true })
  async getAllUsers(
    @Query() pagination: PaginationDto,
    @Query() filter: FilterUserRequestDto,
  ) {
    return await this.userService.getAllUsers(pagination, filter);
  }

  @Get('/:id')
  @ApiOperation({ summary: 'Get user by id' })
  @ApiSuccessResponse({ type: UserResponseDto })
  async getUserById(@Param('id') id: string): Promise<UserResponseDto> {
    return await this.userService.getUserById(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create user' })
  @ApiSuccessResponse({ type: UserResponseDto })
  async createUser(
    @Body() doc: CreateUserRequestDto,
    @Req() req: Request,
  ): Promise<UserResponseDto> {
    return await this.userService.createUser(req.user.id, doc);
  }

  @Patch('/:id/block')
  @UseInterceptors(NoContentResponse)
  @ApiOperation({ summary: 'Block user' })
  @ApiSuccessResponse({ type: BooleanResponse })
  async blockUser(@Param('id') id: string): Promise<void> {
    return await this.userService.blockUser(id);
  }

  @Patch('/:id/activate')
  @UseInterceptors(NoContentResponse)
  @ApiOperation({ summary: 'Activate user' })
  @ApiSuccessResponse({ type: BooleanResponse })
  async activateUser(@Param('id') id: string): Promise<void> {
    return await this.userService.activateUser(id);
  }

  @Patch('/:id/reset-password')
  @UseInterceptors(NoContentResponse)
  @ApiOperation({ summary: 'Reset password user' })
  @ApiSuccessResponse({ type: BooleanResponse })
  async resetPasswordUser(@Param('id') id: string): Promise<void> {
    return await this.userService.resetPassword(id);
  }
}
