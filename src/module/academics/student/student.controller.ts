import { Controller, Post, Body, Get, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Roles } from 'src/module/common/decorator/role.decorator';
import { Role } from 'src/module/user/role.enum';
import { SubmissionService } from './student.service';
import { CreateSubmissionDto } from './student.dto';
import { JwtAuthGuard } from 'src/module/common/Gaurds/jwt-authgaurd';
import { RoleGuard } from 'src/module/common/Gaurds/role.gaurd';

@ApiTags('Submissions')
@ApiBearerAuth()
@Controller('submissions')
export class SubmissionController {
  constructor(private readonly submissionService: SubmissionService) {}

  @Post('submit')
  @UseGuards(JwtAuthGuard, RoleGuard)
  @Roles(Role.STUDENT)
  @ApiOperation({ summary: 'Submit an assignment to a teacher' })
  submitAssignment(
    @Body() dto: CreateSubmissionDto,
    @Req() req,
  ) {
    const studentId = req.user.userId; // student from token
    return this.submissionService.submitAssignment(dto, studentId);
  }

  @Get('teacher')
  @UseGuards(JwtAuthGuard, RoleGuard)
  @Roles(Role.TEACHER)
  @ApiOperation({ summary: 'View submissions received by the teacher' })
  getTeacherSubmissions(@Req() req) {
    const teacherId = req.user.userId;
    return this.submissionService.getSubmissionsForTeacher(teacherId);
  }

  @Get('student')
  @UseGuards(JwtAuthGuard, RoleGuard)
  @Roles(Role.STUDENT)
  @ApiOperation({ summary: 'View submissions made by the student' })
  getStudentSubmissions(@Req() req) {
    const studentId = req.user.userId;
    return this.submissionService.getStudentSubmissions(studentId);
  }
}
