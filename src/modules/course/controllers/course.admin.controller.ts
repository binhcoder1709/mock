import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { CourseService } from '../services/course.service';
import { ApiSuccessPaginatedResponse } from 'src/common/decorators/swagger.decorator';
import { CourseResponseDto } from '../dto/response/course.response.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { CourseFilterRequestDto } from '../dto/request/course-filter.request.dto';
import { PaginationResponse } from 'src/common/interfaces/response.interface';

@Controller('/admin/courses')
@UseGuards(AuthGuard)
@ApiTags('Course')
@ApiBearerAuth()
export class AdminCourseController {
  constructor(private readonly courseService: CourseService) {}

  @Get()
  @ApiOperation({ summary: 'Get all courses' })
  @ApiSuccessPaginatedResponse({ type: CourseResponseDto, isArray: true })
  async getAllCourses(
    @Query() pagination: PaginationDto,
    @Query() filter: CourseFilterRequestDto,
  ): Promise<PaginationResponse<CourseResponseDto>> {
    return await this.courseService.getAllCourses(pagination, filter);
  }
}
