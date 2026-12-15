import { Injectable, NotFoundException } from '@nestjs/common';
import {
  SchoolResponseDto,
  ShortSchoolResponseDto,
  UpdateSchoolDto,
} from './dto';
import { PrismaService } from '../prisma/prisma.service';
import { User } from '../../generated/prisma';

@Injectable()
export class SchoolsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<ShortSchoolResponseDto[]> {
    const schools = await this.prisma.school.findMany({
      select: { id: true, name: true, motto: true },
    });
    if (schools.length === 0) throw new NotFoundException('No school found');

    return schools;
  }

  async findMySchool(user: User): Promise<SchoolResponseDto> {
    const school = await this.prisma.school.findFirst({
      where: {
        users: { some: { id: user.id } },
      },
    });

    if (!school) throw new NotFoundException('School not found');

    return school;
  }

  async update(
    user: User,
    updateSchoolDto: UpdateSchoolDto,
  ): Promise<SchoolResponseDto> {
    const school = await this.prisma.school.findFirst({
      where: {
        users: { some: { id: user.id } },
      },
    });

    if (!school) throw new NotFoundException('School not found');

    return await this.prisma.school.update({
      where: { id: school.id },
      data: { ...updateSchoolDto },
    });
  }
}
