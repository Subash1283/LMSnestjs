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
import { FacultyService } from './faculty.service';
import { CreateFacultyDto } from './faculty.dto';
import { UpdateFacultyDto } from './updatefaculty.dto';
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

@ApiTags('Faculty')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), RoleGuard)
@Controller('faculty')
@Roles(Role.ADMIN)
export class FacultyController {
  constructor(private readonly facultyService: FacultyService) {}

  @Post()
 
  @ApiBody({ type: CreateFacultyDto })
  @ApiResponse({ status: 201, description: 'Faculty created successfully' })
  create(@Body() createFacultyDto: CreateFacultyDto) {
    return this.facultyService.create(createFacultyDto);
  }

  @Get()
  
  @ApiResponse({ status: 200, description: 'Get all faculties' })
  findAll() {
    return this.facultyService.findAll();
  }

  @Get(':id')
  
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Get faculty by id' })
  @ApiResponse({ status: 404, description: 'Faculty not found' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.facultyService.findOne(id);
  }

  @Patch(':id')
 
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateFacultyDto })
  @ApiResponse({ status: 200, description: 'Faculty updated successfully' })
  @ApiResponse({ status: 404, description: 'Faculty not found' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateFacultyDto: UpdateFacultyDto,
  ) {
    return this.facultyService.update(id, updateFacultyDto);
  }

  @Delete(':id')
  
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Faculty deleted successfully' })
  @ApiResponse({ status: 404, description: 'Faculty not found' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.facultyService.delete(id);
  }
}
 