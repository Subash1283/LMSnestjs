import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Subject } from './subject.entity';
import { CreateSubjectDto } from './subject.dto';
import { UpdateSubjectDto } from './subjectupdate.dto';

@Injectable()
export class SubjectService {
  constructor(
    @InjectRepository(Subject)
    private readonly subjectRepo: Repository<Subject>,
  ) {}

  // CREATE
  async create(dto: CreateSubjectDto) {
    const exist = await this.subjectRepo.findOne({
      where: { subjectCode: dto.subjectCode },
    });
    if (exist) {
      throw new BadRequestException('Subject with this code already exists');
    }

    const subject = this.subjectRepo.create(dto);
    return await this.subjectRepo.save(subject);
  }

  // FIND ALL
  async findAll() {
    return await this.subjectRepo.find();
  }

  // FIND ONE
  async findOne(id: number) {
    const subject = await this.subjectRepo.findOne({ where: { id } });
    if (!subject) throw new NotFoundException('Subject not found');
    return subject;
  }

  // UPDATE
  async update(id: number, dto: UpdateSubjectDto) {
    const subject = await this.findOne(id);

    // Optional: uniqueness check for subjectCode update
    if (dto.subjectCode) {
      const exist = await this.subjectRepo.findOne({
        where: { subjectCode: dto.subjectCode },
      });
      if (exist && exist.id !== id) {
        throw new BadRequestException('Subject code already in use');
      }
    }

    Object.assign(subject, dto);
    return await this.subjectRepo.save(subject);
  }

  // DELETE
  async delete(id: number) {
    const subject = await this.findOne(id);
    await this.subjectRepo.delete(subject);
    return { message: 'Subject deleted successfully' };
  }
}
