import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSemesterDto {
  @ApiProperty({
    example: 'First Semester',
    description: 'Name of the semester',
  })
  @IsString()
  @IsNotEmpty()
  semesterName: string;
}
