import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSubjectDto {
  @ApiProperty({ example: 'Data Structures', description: 'Name of the subject' })
  @IsString()
  @IsNotEmpty()
  subjectName: string;

  @ApiProperty({ example: 'BCA-DS-201', description: 'Unique subject code' })
  @IsString()
  @IsNotEmpty()
  subjectCode: string;
}
