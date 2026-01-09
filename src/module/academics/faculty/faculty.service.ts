import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Faculty } from './faculty.entity';
import { CreateFacultyDto } from './faculty.dto';
import { UpdateFacultyDto } from './updatefaculty.dto';
@Injectable()
export class FacultyService {
  constructor(
    @InjectRepository(Faculty)
    private readonly facultyRepository: Repository<Faculty>,
  ) {}

  async create(createFacultyDto: CreateFacultyDto): Promise<Faculty> {
    const faculty = this.facultyRepository.create(createFacultyDto);
    return this.facultyRepository.save(faculty);
  }

  async findAll(): Promise<Faculty[]> {
    return this.facultyRepository.find({
      relations: ['courseofferring'],
    });
  }

  async findOne(id: number): Promise<Faculty> {
    const faculty = await this.facultyRepository.findOne({
      where: { id },
      relations: ['courseofferring'],
    });

    if (!faculty) throw new NotFoundException(`Faculty with id ${id} not found`);
    return faculty;
  }

  async update(id: number, updateFacultyDto: UpdateFacultyDto): Promise<Faculty> {
    const faculty = await this.findOne(id);
    Object.assign(faculty, updateFacultyDto);
    return this.facultyRepository.save(faculty);
  }

  async delete(id: number): Promise<void> {
    const result = await this.facultyRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Faculty with id ${id} not found`);
    }
  }
}
