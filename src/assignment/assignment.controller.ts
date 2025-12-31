import { Controller, Post, Body, Get, Param, Delete, Patch, UseGuards, BadRequestException } from '@nestjs/common';
import { AssignmentService } from './assignment.service';
import { Roles } from 'src/module/common/decorator/role.decorator';
import { Role } from 'src/module/user/role.enum';
import { RoleGuard } from 'src/module/common/Gaurds/role.gaurd';
import { JwtAuthGuard } from 'src/module/common/Gaurds/jwt-authgaurd';
import { CreateAssignmentDto } from './entity/dto/assignment.dto';

@UseGuards(JwtAuthGuard, RoleGuard)
@Controller('assignments')
export class AssignmentController {
  constructor(private readonly assignmentService: AssignmentService) {}

  // Static routes first
  @Post('create')
  @Roles(Role.TEACHER)
  createAssignment(@Body() createDto: CreateAssignmentDto) {
    return this.assignmentService.createAssignment(createDto);
  }

  @Get('all')
  @Roles(Role.STUDENT, Role.TEACHER)
  findAllAssignments() {
    return this.assignmentService.findAssignmentList();
  }

  // Dynamic ID routes come last
  @Get('get/:id')
  @Roles(Role.ADMIN, Role.STUDENT, Role.TEACHER)
  findAssignment(@Param('id') id: string) {
    const numericId = Number(id);
    if (isNaN(numericId)) throw new BadRequestException('ID must be a number');
    return this.assignmentService.findAssignmentById(numericId);
  }

   @Patch('update/:id')
  @Roles(Role.TEACHER)
  updateAssignment(@Param('id') id: string, @Body() updateDto: CreateAssignmentDto) {
    return this.assignmentService.updateAssignment(Number(id), updateDto);
  }
  
  @Delete('delete/:id')
  @Roles(Role.ADMIN, Role.TEACHER)
  deleteAssignment(@Param('id') id: string) {
    return this.assignmentService.deleteAssignment(Number(id));
  }
}
