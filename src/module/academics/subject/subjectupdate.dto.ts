import { PartialType } from '@nestjs/swagger';
import { CreateSubjectDto } from './subject.dto';

export class UpdateSubjectDto extends PartialType(CreateSubjectDto) {}
