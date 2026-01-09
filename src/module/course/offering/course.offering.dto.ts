import { IsInt, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCourseOfferingDto {
  @ApiProperty({ example: 1, description: 'Faculty ID' })
  @IsInt()
  @IsNotEmpty()
  facultyId: number;

  @ApiProperty({ example: 2, description: 'Semester ID' })
  @IsInt()
  @IsNotEmpty()
  semesterId: number;

  @ApiProperty({ example: 5, description: 'Subject ID' })
  @IsInt()
  @IsNotEmpty()
  subjectId: number;

  @ApiProperty({ example: 3, description: 'Teacher (User) ID' })
  @IsInt()
  @IsNotEmpty()
  teacherId: number;
}
