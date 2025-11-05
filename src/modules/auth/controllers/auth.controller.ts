import {
  Body,
  Controller,
  Post,
  Req,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from '../services/auth.service';
import { ApiSuccessResponse } from 'src/common/decorators/swagger.decorator';
import { LoginResponseDto } from '../dtos/response/login.response.dto';
import { LoginRequestDto } from '../dtos/request/login.request.dto';
import { Request } from 'express';
import { RegisterResponseDto } from '../dtos/response/register.response.dto';
import { RegisterRequestDto } from '../dtos/request/register.request.dto';
import { RefreshTokenResponseDto } from '../dtos/response/refresh-token.response.dto';
import { RefreshTokenRequestDto } from '../dtos/request/refresh-token.request.dto';
import { BooleanResponse } from 'src/common/interfaces/response.interface';
import { NoContentResponse } from 'src/common/interceptors/no-content-response.interceptor';
import { AuthGuard } from 'src/common/guards/auth.guard';

@Controller('/auth')
@ApiTags('Auth')
@ApiBearerAuth()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/login')
  @ApiOperation({ summary: 'Login account' })
  @ApiSuccessResponse({ type: LoginResponseDto })
  async login(
    @Req() req: Request,
    @Body() doc: LoginRequestDto,
  ): Promise<LoginResponseDto> {
    return await this.authService.login(doc, req.agent);
  }

  @Post('/register')
  @ApiOperation({ summary: 'Register user account' })
  @ApiSuccessResponse({ type: RegisterResponseDto })
  async register(
    @Body() doc: RegisterRequestDto,
  ): Promise<RegisterResponseDto> {
    return await this.authService.register(doc);
  }

  @Post('/refresh-token')
  @ApiOperation({ summary: 'Refresh token' })
  @ApiSuccessResponse({ type: RefreshTokenResponseDto })
  async refreshToken(
    @Body() doc: RefreshTokenRequestDto,
  ): Promise<RefreshTokenResponseDto> {
    return await this.authService.refreshToken(doc);
  }

  @Post('/logout')
  @UseGuards(AuthGuard)
  @UseInterceptors(NoContentResponse)
  @ApiOperation({ summary: 'Logout account' })
  @ApiSuccessResponse({ type: BooleanResponse })
  async logout(@Req() req: Request): Promise<void> {
    return await this.authService.logout(req.user.id, req.agent.ua);
  }
}
