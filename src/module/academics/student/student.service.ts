import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Submission } from './student.entity';
import { CreateSubmissionDto } from './student.dto';
import { User } from 'src/module/user/entity/user.entity';
import { Assignment } from 'src/assignment/entity/assignment.entity';

@Injectable()
export class SubmissionService {
  constructor(
    @InjectRepository(Submission)
    private submissionRepo: Repository<Submission>,

    @InjectRepository(User)
    private userRepo: Repository<User>,

    @InjectRepository(Assignment)
    private assignmentRepo: Repository<Assignment>,
  ) {}

  /**
   * Student submits assignment to teacher
   */
  async submitAssignment(dto: CreateSubmissionDto, studentId: number) {
    // Validate student exists
    const student = await this.userRepo.findOne({ where: { id: studentId } });
    if (!student) throw new NotFoundException('Student not found');

    // Validate teacher exists and has TEACHER role
    const teacher = await this.userRepo.findOne({ where: { id: dto.teacherId } });
    if (!teacher) throw new NotFoundException('Teacher not found');
    if (!teacher.role || teacher.role.toLowerCase() !== 'teacher') {
      throw new BadRequestException('The provided teacherId does not belong to a teacher');
    }

    // Validate assignment exists and load teacher relation
    const assignment = await this.assignmentRepo.findOne({
      where: { id: dto.assignmentId },
      relations: ['teacher'],
    });
    if (!assignment) throw new NotFoundException('Assignment not found');

    // Check teacher is assigned to this assignment
    if (assignment.teacher && assignment.teacher.id !== teacher.id) {
      throw new BadRequestException('This teacher is not assigned to this assignment');
    }

    // Prevent duplicate submission using QueryBuilder
    const existing = await this.submissionRepo
      .createQueryBuilder('submission')
      .leftJoin('submission.assignment', 'assignment')
      .leftJoin('submission.student', 'student')
      .where('assignment.id = :assignmentId', { assignmentId: dto.assignmentId })
      .andWhere('student.id = :studentId', { studentId })
      .getOne();

    if (existing) {
      throw new BadRequestException('You have already submitted this assignment');
    }

    // Create submission
    const submission = this.submissionRepo.create({
      student,
      teacher,
      assignment,
      fileUrl: dto.fileUrl,
      answerText: dto.answerText,
    });

    const saved = await this.submissionRepo.save(submission);

    return this.removePasswords(saved);
  }

  /**
   * Get all submissions for a teacher
   */
  async getSubmissionsForTeacher(teacherId: number) {
    const submissions = await this.submissionRepo.find({
      where: { teacher: { id: teacherId } },
      relations: ['student', 'assignment', 'teacher'],
      order: { submittedAt: 'DESC' },
    });

    return submissions.map(sub => this.removePasswords(sub));
  }

  /**
   * Get all submissions by a student
   */
  async getStudentSubmissions(studentId: number) {
    const submissions = await this.submissionRepo.find({
      where: { student: { id: studentId } },
      relations: ['assignment', 'teacher', 'student'],
      order: { submittedAt: 'DESC' },
    });

    return submissions.map(sub => this.removePasswords(sub));
  }

  /**
   * Helper to remove passwords from student and teacher
   */
  private removePasswords(submission: Submission): Submission {
    if (submission.student) {
      const { password, ...studentSafe } = submission.student;
      submission.student = studentSafe as any;
    }
    if (submission.teacher) {
      const { password, ...teacherSafe } = submission.teacher;
      submission.teacher = teacherSafe as any;
    }
    return submission;
  }
}
