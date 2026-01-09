import { PartialType } from '@nestjs/swagger';
import { CreateCourseOfferingDto } from './course.offering.dto';

export class UpdateCourseOfferingDto extends PartialType(
  CreateCourseOfferingDto,
) {}
