import { ApiProperty } from '@nestjs/swagger';
import { School } from '../../../generated/prisma';

export class SchoolResponseDto implements Omit<School, 'masterPasswordHash'> {
  @ApiProperty()
  id!: string;
  @ApiProperty()
  name!: string;
  @ApiProperty()
  motto!: string;
  @ApiProperty()
  phoneNumber!: string;
  @ApiProperty()
  email!: string;
  @ApiProperty()
  address!: string;
  @ApiProperty()
  ministryAccreditationNumber!: string;
  @ApiProperty()
  createdAt!: Date;
  @ApiProperty()
  updatedAt!: Date;
}

export class ShortSchoolResponseDto implements Pick<
  School,
  'id' | 'name' | 'motto'
> {
  @ApiProperty()
  id!: string;
  @ApiProperty()
  name!: string;
  @ApiProperty()
  motto!: string;
}
