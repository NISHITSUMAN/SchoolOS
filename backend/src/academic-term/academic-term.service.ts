import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { User } from '../../generated/prisma';
import { PrismaService } from '../prisma/prisma.service';
import {
  AcademicTermResponseDto,
  CreateAcademicTermDto,
  UpdateAcademicTermDto,
} from './dto';
import { GeneralOkResponseDto } from '../common/dto';

@Injectable()
export class AcademicTermService {
  constructor(private readonly prisma: PrismaService) {}
  async create(
    createAcademicTermDto: CreateAcademicTermDto,
    user: User,
  ): Promise<AcademicTermResponseDto> {
    const { academicSessionId, endDate, name, startDate, status } =
      createAcademicTermDto;

    const academicSession = await this.prisma.academicSession.findFirst({
      where: { id: academicSessionId, schoolId: user.schoolId },
    });
    if (!academicSession)
      throw new NotFoundException('Academic session not found');

    const academicTerm = await this.prisma.$transaction(async (tx) => {
      if (status === 'active')
        await tx.academicTerm.updateMany({
          where: { academicSessionId },
          data: { status: 'inactive' },
        });

      return await tx.academicTerm.create({
        data: {
          endDate,
          name,
          startDate,
          academicSession: { connect: { id: academicSession.id } },
        },
        include: { academicSession: true },
      });
    });
    return academicTerm;
  }

  async findAll(user: User): Promise<AcademicTermResponseDto[]> {
    const academicTerms = await this.prisma.academicTerm.findMany({
      where: { academicSession: { schoolId: user.schoolId } },
      include: { academicSession: true },
    });

    if (academicTerms.length === 0)
      throw new NotFoundException('No academic term found');

    return academicTerms;
  }

  async findOne(id: string, user: User): Promise<AcademicTermResponseDto> {
    const academicTerm = await this.prisma.academicTerm.findUnique({
      where: { id, academicSession: { schoolId: user.schoolId } },
      include: { academicSession: true },
    });
    if (!academicTerm) throw new NotFoundException('Academic term not found');

    return academicTerm;
  }

  async update(
    id: string,
    updateAcademicTermDto: UpdateAcademicTermDto,
    user: User,
  ): Promise<AcademicTermResponseDto> {
    const { status } = updateAcademicTermDto;
    const academicTerm = await this.prisma.academicTerm.findUnique({
      where: { id, academicSession: { schoolId: user.schoolId } },
      include: { academicSession: true },
    });
    if (!academicTerm) throw new NotFoundException('Academic term not found');

    if (!status || academicTerm.status === status) return academicTerm;

    return await this.prisma.$transaction(async (tx) => {
      await tx.academicTerm.updateMany({
        where: { academicSession: { schoolId: user.schoolId } },
        data: { status: 'inactive' },
      });

      return await tx.academicTerm.update({
        where: { id: academicTerm.id },
        data: { status: 'active' },
        include: { academicSession: true },
      });
    });
  }

  async remove(id: string, user: User): Promise<GeneralOkResponseDto> {
    const academicTerm = await this.prisma.academicTerm.findUnique({
      where: { id, academicSession: { schoolId: user.schoolId } },
    });

    if (!academicTerm) throw new NotFoundException('Academic term not found');

    if (academicTerm.status === 'active')
      throw new BadRequestException(
        "You can't delete an academic term that is active",
      );

    await this.prisma.academicTerm.delete({ where: { id } });

    return { messages: 'Academic term deleted successfully' };
  }
}
