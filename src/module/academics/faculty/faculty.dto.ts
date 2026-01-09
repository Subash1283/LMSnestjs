import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateFacultyDto {
  @ApiProperty({
    example: 'BCA Faculty',
    description: 'Name of the faculty',
  })
  @IsString()
  @IsNotEmpty()
  facultyName: string;
}
