import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CourseService } from '../services/course.service';
import {
  ApiSuccessPaginatedResponse,
  ApiSuccessResponse,
} from 'src/common/decorators/swagger.decorator';
import { CourseResponseDto } from '../dto/response/course.response.dto';
import { Request } from 'express';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { CourseFilterRequestDto } from '../dto/request/course-filter.request.dto';
import { PaginationResponse } from 'src/common/interfaces/response.interface';
import { CreateCourseRequestDto } from '../dto/request/create-course.request.dto';
import { AuthGuard } from 'src/common/guards/auth.guard';

@Controller('/courses')
@UseGuards(AuthGuard)
@ApiTags('Course')
@ApiBearerAuth()
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @Get('/me')
  @ApiOperation({ summary: 'Get own course' })
  @ApiSuccessPaginatedResponse({ type: CourseResponseDto, isArray: true })
  async getOwnCourse(
    @Req() req: Request,
    @Query() pagination: PaginationDto,
    @Query() filter: CourseFilterRequestDto,
  ): Promise<PaginationResponse<CourseResponseDto>> {
    return await this.courseService.getOwnCourse(
      req.user.id,
      pagination,
      filter,
    );
  }

  @Post()
  @ApiOperation({ summary: 'Create course' })
  @ApiSuccessResponse({ type: CourseResponseDto })
  async createCourse(
    @Req() req: Request,
    @Body() doc: CreateCourseRequestDto,
  ): Promise<CourseResponseDto> {
    return await this.courseService.createCourse(req.user.id, doc);
  }
}
