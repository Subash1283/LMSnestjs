import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Patch,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from 'src/module/common/decorator/role.decorator';
import { RoleGuard } from 'src/module/common/Gaurds/role.gaurd';
import { Role } from 'src/module/user/role.enum';
import { CreateCourseOfferingDto } from './course.offering.dto';
import { CourseService } from './course.offering.service';
import { ApiBearerAuth, ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UpdateCourseOfferingDto } from './update.courseofferring.dto';

@ApiTags('Course Offering')
@ApiBearerAuth()
@Controller('admin/assignTeacher')
@UseGuards(AuthGuard('jwt'), RoleGuard)
@Roles(Role.ADMIN)
export class CourseOfferringController {
  constructor(private readonly courseService: CourseService) {}

  @Post()
  @ApiOperation({ summary: 'Assign teacher to subject for a semester' })
  @ApiResponse({ status: 201, description: 'Course offering created successfully' })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  create(@Body() dto: CreateCourseOfferingDto) {
    return this.courseService.createOffering(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all course offerings' })
  @ApiResponse({ status: 200, description: 'Returned all offerings' })
  findAll() {
    return this.courseService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get single course offering by ID' })
  @ApiResponse({ status: 200, description: 'Returned offering' })
  @ApiResponse({ status: 404, description: 'Offering not found' })
  findOne(@Param('id') id: string) {
    return this.courseService.findOne(Number(id));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update course offering details' })
  @ApiResponse({ status: 200, description: 'Offering updated' })
  @ApiResponse({ status: 404, description: 'Offering not found' })
  update(@Param('id') id: string, @Body() dto: UpdateCourseOfferingDto) {
    return this.courseService.update(Number(id), dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete course offering' })
  @ApiResponse({ status: 200, description: 'Offering deleted successfully' })
  @ApiResponse({ status: 404, description: 'Offering not found' })
  delete(@Param('id') id: string) {
    return this.courseService.delete(Number(id));
  }
}
