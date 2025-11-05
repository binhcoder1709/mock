import {
  Body,
  Controller,
  Get,
  Patch,
  Req,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { UserService } from '../services/user.service';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { ApiSuccessResponse } from 'src/common/decorators/swagger.decorator';
import { UserResponseDto } from '../dtos/response/user.response.dto';
import { UpdateUserRequestDto } from '../dtos/request/update-user.request.dto';
import { BooleanResponse } from 'src/common/interfaces/response.interface';
import { NoContentResponse } from 'src/common/interceptors/no-content-response.interceptor';
import { UpdatePasswordRequestDto } from '../dtos/request/update-password.request.dto';

@Controller('/users')
@UseGuards(AuthGuard)
@ApiTags('User')
@ApiBearerAuth()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('/me')
  @ApiOperation({ summary: 'Get profile user' })
  @ApiSuccessResponse({ type: UserResponseDto })
  async getUserProfile(@Req() req: Request): Promise<UserResponseDto> {
    return await this.userService.getUserProfile(req.user.id);
  }

  @Patch('/me')
  @ApiOperation({ summary: 'Update profile' })
  @ApiSuccessResponse({ type: UserResponseDto })
  async updateProfile(
    @Req() req: Request,
    @Body() doc: UpdateUserRequestDto,
  ): Promise<UserResponseDto> {
    return await this.userService.updateProfile(req.user.id, doc);
  }

  @Patch('/password')
  @UseInterceptors(NoContentResponse)
  @ApiOperation({ summary: 'Update password' })
  @ApiSuccessResponse({ type: BooleanResponse })
  async updatePassword(
    @Req() req: Request,
    @Body() doc: UpdatePasswordRequestDto,
  ): Promise<void> {
    return await this.userService.updatePassword(req.user.id, doc);
  }
}
