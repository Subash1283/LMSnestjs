import {
  IsString,
  IsNotEmpty,
  IsDateString,
  IsOptional,
  IsBoolean,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAssignmentDto {
  @ApiProperty({
    example: 'NestJS CRUD Assignment',
    description: 'Title of the assignment',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: 'Build a CRUD module using NestJS and TypeORM',
    description: 'Detailed assignment description',
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({
    example: '2026-01-15',
    description: 'Assignment due date (ISO 8601 format)',
  })
  @IsDateString()
  dueDate: Date;

  @ApiPropertyOptional({
    example: false,
    description: 'Whether the assignment is submitted',
  })
  @IsOptional()
  @IsBoolean()
  isSubmitted?: boolean;

  @ApiPropertyOptional({
    example: 'https://example.com/uploads/assignment1.pdf',
    description: 'Assignment file URL',
  })
  @IsOptional()
  @IsString()
  fileUrl?: string;
}
