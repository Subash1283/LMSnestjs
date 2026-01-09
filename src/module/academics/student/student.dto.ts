import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateSubmissionDto {
  @ApiProperty({ example: 12, description: 'Assignment ID' })
  @IsNumber()
  @IsNotEmpty()
  assignmentId: number;

  @ApiProperty({ example: 5, description: 'Teacher ID to whom submission is made' })
  @IsNumber()
  @IsNotEmpty()
  teacherId: number;

  @ApiProperty({ example: 'My written answer for the assignment', required: false })
  @IsString()
  @IsOptional()
  answerText?: string;

  @ApiProperty({ example: 'https://cloud.com/assignment-file.pdf', required: false })
  @IsString()
  @IsOptional()
  fileUrl?: string;
}
