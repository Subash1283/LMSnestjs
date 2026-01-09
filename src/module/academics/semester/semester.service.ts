import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Semester } from './semester.entity';
import { CreateSemesterDto } from './semester.dto';
import { UpdateSemesterDto } from './update.dto';

@Injectable()
export class SemesterService {
  constructor(
    @InjectRepository(Semester)
    private readonly semesterRepository: Repository<Semester>,
  ) {}

  async create(createSemesterDto: CreateSemesterDto): Promise<Semester> {
    const semester = this.semesterRepository.create(createSemesterDto);
    return this.semesterRepository.save(semester);
  }

  async findAll(): Promise<Semester[]> {
    return this.semesterRepository.find({
      relations: ['courseOfferring'],
    });
  }

  async findOne(id: number): Promise<Semester> {
    const semester = await this.semesterRepository.findOne({
      where: { id },
      relations: ['courseOfferring'],
    });

    if (!semester) throw new NotFoundException(`Semester with id ${id} not found`);
    return semester;
  }

  async update(id: number, updateSemesterDto: UpdateSemesterDto): Promise<Semester> {
    const semester = await this.findOne(id);
    Object.assign(semester, updateSemesterDto);
    return this.semesterRepository.save(semester);
  }

  async delete(id: number): Promise<void> {
    const result = await this.semesterRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Semester with id ${id} not found`);
    }
  }
}
