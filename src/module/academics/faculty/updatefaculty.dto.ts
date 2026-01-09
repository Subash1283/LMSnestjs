import { PartialType } from '@nestjs/swagger';
import { CreateFacultyDto } from './faculty.dto';

export class UpdateFacultyDto extends PartialType(CreateFacultyDto) {}
