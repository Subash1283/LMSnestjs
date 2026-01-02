import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Delete,
  Patch,
  UseGuards,
  BadRequestException,
} from '@nestjs/common';
import { AssignmentService } from './assignment.service';
import { Roles } from 'src/module/common/decorator/role.decorator';
import { Role } from 'src/module/user/role.enum';
import { RoleGuard } from 'src/module/common/Gaurds/role.gaurd';
import { JwtAuthGuard } from 'src/module/common/Gaurds/jwt-authgaurd';
import { CreateAssignmentDto } from './entity/dto/assignment.dto';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiBody,
  ApiParam,
  ApiResponse,
} from '@nestjs/swagger';

@ApiTags('Assignments')
@ApiBearerAuth() // 🔐 JWT required
@UseGuards(JwtAuthGuard, RoleGuard)
@Controller('assignments')
export class AssignmentController {
  constructor(private readonly assignmentService: AssignmentService) {}

  // ➕ Create Assignment
  @Post('create')
  @Roles(Role.TEACHER)
  @ApiOperation({ summary: 'Create assignment (Teacher only)' })
  @ApiBody({ type: CreateAssignmentDto })
  @ApiResponse({ status: 201, description: 'Assignment created successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden (Role restricted)' })
  createAssignment(@Body() createDto: CreateAssignmentDto) {
    return this.assignmentService.createAssignment(createDto);
  }

  // 📄 Get All Assignments
  @Get('all')
  @Roles(Role.STUDENT, Role.TEACHER)
  @ApiOperation({ summary: 'Get all assignments (Student & Teacher)' })
  @ApiResponse({ status: 200, description: 'Assignment list fetched' })
  findAllAssignments() {
    return this.assignmentService.findAssignmentList();
  }

  // 🔍 Get Assignment by ID
  @Get('get/:id')
  @Roles(Role.ADMIN, Role.STUDENT, Role.TEACHER)
  @ApiOperation({ summary: 'Get assignment by ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Assignment found' })
  @ApiResponse({ status: 400, description: 'ID must be a number' })
  findAssignment(@Param('id') id: string) {
    const numericId = Number(id);
    if (isNaN(numericId)) {
      throw new BadRequestException('ID must be a number');
    }
    return this.assignmentService.findAssignmentById(numericId);
  }

  // ✏️ Update Assignment
  @Patch('update/:id')
  @Roles(Role.TEACHER)
  @ApiOperation({ summary: 'Update assignment (Teacher only)' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiBody({ type: CreateAssignmentDto })
  @ApiResponse({ status: 200, description: 'Assignment updated successfully' })
  updateAssignment(
    @Param('id') id: string,
    @Body() updateDto: CreateAssignmentDto,
  ) {
    return this.assignmentService.updateAssignment(Number(id), updateDto);
  }

  // ❌ Delete Assignment
  @Delete('delete/:id')
  @Roles(Role.ADMIN, Role.TEACHER)
  @ApiOperation({ summary: 'Delete assignment (Admin & Teacher)' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Assignment deleted successfully' })
  deleteAssignment(@Param('id') id: string) {
    return this.assignmentService.deleteAssignment(Number(id));
  }
}
