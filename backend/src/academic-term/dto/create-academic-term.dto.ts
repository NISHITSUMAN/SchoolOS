import { ApiProperty } from '@nestjs/swagger';
import { $Enums, AcademicTerm } from '../../../generated/prisma';
import { IsDateString, IsEnum, IsString, IsUUID } from 'class-validator';

export class CreateAcademicTermDto implements Omit<
  AcademicTerm,
  'id' | 'createdAt' | 'updatedAt'
> {
  @ApiProperty()
  @IsString()
  name!: string;
  @ApiProperty()
  @IsDateString()
  startDate!: Date;
  @ApiProperty()
  @IsDateString()
  endDate!: Date;
  @ApiProperty({ enum: $Enums.AcademicTermStatus, default: 'active' })
  @IsEnum($Enums.AcademicTermStatus)
  status!: $Enums.AcademicTermStatus;
  @ApiProperty()
  @IsUUID()
  academicSessionId!: string;
}
