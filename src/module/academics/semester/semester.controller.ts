import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Patch,
  Delete,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { SemesterService } from './semester.service';
import { CreateSemesterDto } from './semester.dto';
import { UpdateSemesterDto } from './update.dto';
import {
  ApiTags,
  ApiResponse,
  ApiParam,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { Roles } from 'src/module/common/decorator/role.decorator';
import { Role } from 'src/module/user/role.enum';
import { RoleGuard } from 'src/module/common/Gaurds/role.gaurd';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('Semester')
@ApiBearerAuth() // <-- required for Swagger authentication button
@UseGuards(AuthGuard('jwt'), RoleGuard)
@Roles(Role.ADMIN)
@Controller('semester')
export class SemesterController {
  constructor(private readonly semesterService: SemesterService) {}

  @Post()
  @ApiBody({ type: CreateSemesterDto })
  @ApiResponse({ status: 201, description: 'Semester created successfully' })
  create(@Body() createSemesterDto: CreateSemesterDto) {
    return this.semesterService.create(createSemesterDto);
  }

  @Get()
  @ApiResponse({ status: 200, description: 'Get all semesters' })
  findAll() {
    return this.semesterService.findAll();
  }

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Get semester by id' })
  @ApiResponse({ status: 404, description: 'Semester not found' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.semesterService.findOne(id);
  }

  @Patch(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateSemesterDto })
  @ApiResponse({ status: 200, description: 'Semester updated successfully' })
  @ApiResponse({ status: 404, description: 'Semester not found' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateSemesterDto: UpdateSemesterDto,
  ) {
    return this.semesterService.update(id, updateSemesterDto);
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Semester deleted successfully' })
  @ApiResponse({ status: 404, description: 'Semester not found' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.semesterService.delete(id);
  }
}
