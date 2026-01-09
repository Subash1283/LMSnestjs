import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Faculty } from 'src/module/academics/faculty/faculty.entity';
import { Semester } from 'src/module/academics/semester/semester.entity';
import { Subject } from 'src/module/academics/subject/subject.entity';
import { User } from 'src/module/user/entity/user.entity';
import { Role } from 'src/module/user/role.enum';
import { Courseofferring } from './course.offering.entity';
import { CreateCourseOfferingDto } from './course.offering.dto';
import { UpdateCourseOfferingDto } from './update.courseofferring.dto';

@Injectable()
export class CourseService {
  constructor(
    @InjectRepository(Faculty)
    private readonly facultyRepo: Repository<Faculty>,
    @InjectRepository(Semester)
    private readonly semesterRepo: Repository<Semester>,
    @InjectRepository(Subject)
    private readonly subjectRepo: Repository<Subject>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    @InjectRepository(Courseofferring)
    private readonly courseofferringRepo: Repository<Courseofferring>,
  ) {}

  /** Helper: Remove password from teacher */
  private removePassword(offering: Courseofferring) {
    if (offering.teacher) {
      const { password, ...teacherSafe } = offering.teacher;
      offering.teacher = teacherSafe as any;
    }
    return offering;
  }

  // Create Offering
  async createOffering(dto: CreateCourseOfferingDto) {
    const faculty = await this.facultyRepo.findOne({ where: { id: dto.facultyId } });
    if (!faculty) throw new NotFoundException('Faculty not found');

    const semester = await this.semesterRepo.findOne({ where: { id: dto.semesterId } });
    if (!semester) throw new NotFoundException('Semester not found');

    const subject = await this.subjectRepo.findOne({ where: { id: dto.subjectId } });
    if (!subject) throw new NotFoundException('Subject not found');

    const teacher = await this.userRepo.findOne({ where: { id: dto.teacherId } });
    if (!teacher || teacher.role !== Role.TEACHER) {
      throw new BadRequestException('Invalid teacher');
    }

    const offering = this.courseofferringRepo.create({
      faculty,
      semester,
      subject,
      teacher,
    });

    const savedOffering = await this.courseofferringRepo.save(offering);
    return this.removePassword(savedOffering);
  }

  // Find All
  async findAll() {
    const offerings = await this.courseofferringRepo.find({
      relations: ['faculty', 'semester', 'subject', 'teacher'],
    });

    return offerings.map(this.removePassword);
  }

  // Find One
  async findOne(id: number) {
    const offering = await this.courseofferringRepo.findOne({
      where: { id },
      relations: ['faculty', 'semester', 'subject', 'teacher'],
    });

    if (!offering) throw new NotFoundException('Offering not found');
    return this.removePassword(offering);
  }

  // Update
  async update(id: number, dto: UpdateCourseOfferingDto) {
    const offering = await this.findOne(id);

    if (dto.facultyId) {
      const faculty = await this.facultyRepo.findOne({ where: { id: dto.facultyId } });
      if (!faculty) throw new NotFoundException('Faculty not found');
      offering.faculty = faculty;
    }

    if (dto.semesterId) {
      const semester = await this.semesterRepo.findOne({ where: { id: dto.semesterId } });
      if (!semester) throw new NotFoundException('Semester not found');
      offering.semester = semester;
    }

    if (dto.subjectId) {
      const subject = await this.subjectRepo.findOne({ where: { id: dto.subjectId } });
      if (!subject) throw new NotFoundException('Subject not found');
      offering.subject = subject;
    }

    if (dto.teacherId) {
      const teacher = await this.userRepo.findOne({ where: { id: dto.teacherId } });
      if (!teacher || teacher.role !== Role.TEACHER) {
        throw new BadRequestException('Invalid teacher');
      }
      offering.teacher = teacher;
    }

    const updatedOffering = await this.courseofferringRepo.save(offering);
    return this.removePassword(updatedOffering);
  }

  // Delete
  async delete(id: number) {
    const offering = await this.findOne(id);
    await this.courseofferringRepo.delete(offering.id);
    return { message: 'Offering deleted successfully' };
  }
}
