import { PartialType } from '@nestjs/swagger';
import { CreateSemesterDto } from './semester.dto';

export class UpdateSemesterDto extends PartialType(CreateSemesterDto) {}
