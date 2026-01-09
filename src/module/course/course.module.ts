import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CourseService } from './offering/course.offering.service';
import { Faculty } from '../academics/faculty/faculty.entity';
import { Semester } from '../academics/semester/semester.entity';
import { User } from '../user/entity/user.entity';
import { Subject } from '../academics/subject/subject.entity';
import { Courseofferring } from './offering/course.offering.entity';
import { CourseOfferringController } from './offering/course.offering.controller';
import { FacultyService } from '../academics/faculty/faculty.service';
import { SubjectService } from '../academics/subject/subject.service';
import { SemesterService } from '../academics/semester/semester.service';
import { FacultyController } from '../academics/faculty/faculty.controller';
import { SubjectController } from '../academics/subject/subject.controller';
import { SemesterController } from '../academics/semester/semester.controller';
import { Submission } from '../academics/student/student.entity';
import { SubmissionService } from '../academics/student/student.service';
import { SubmissionController } from '../academics/student/student.controller';
import { AssignmentModule } from '../../assignment/assignment.module';
import { Assignment } from 'src/assignment/entity/assignment.entity';

@Module({
  imports: [
    AssignmentModule,
    TypeOrmModule.forFeature([
      Faculty,
      Semester,
      User,
      Subject,
      Courseofferring,
      Submission,
      Assignment,

    ]),
  ],
  providers: [CourseService,FacultyService,SubjectService,SemesterService,SubmissionService],
  exports: [CourseService,FacultyService,SubjectService,SemesterService,SubmissionService],

  controllers: [CourseOfferringController,FacultyController,SubjectController,SemesterController,SubmissionController],
})
export class CourseModule {}
