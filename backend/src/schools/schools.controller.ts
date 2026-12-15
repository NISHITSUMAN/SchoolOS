import { Controller, Get, Body, Patch, UseGuards } from '@nestjs/common';
import { SchoolsService } from './schools.service';
import {
  SchoolResponseDto,
  ShortSchoolResponseDto,
  UpdateSchoolDto,
} from './dto/';
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { JwtGuard, RolesGuard } from '../auth/guard';
import { GetUser, Roles } from '../auth/decorators';
import { type User } from '../../generated/prisma';

@Controller('schools')
export class SchoolsController {
  constructor(private readonly schoolsService: SchoolsService) {}

  @ApiOperation({ summary: 'Get all schools' })
  @ApiResponse({ type: [ShortSchoolResponseDto], status: 200 })
  @Get()
  findAll() {
    return this.schoolsService.findAll();
  }

  @ApiOperation({ summary: 'Get users school' })
  @ApiResponse({ type: SchoolResponseDto, status: 200 })
  @ApiBearerAuth()
  @UseGuards(JwtGuard, RolesGuard)
  @Get('me')
  findMySchool(@GetUser() user: User) {
    return this.schoolsService.findMySchool(user);
  }

  @ApiOperation({ summary: 'Update users school' })
  @ApiResponse({ type: SchoolResponseDto, status: 200 })
  @ApiBearerAuth()
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(['school_admin'])
  @Patch(':id')
  update(@GetUser() user: User, @Body() updateSchoolDto: UpdateSchoolDto) {
    return this.schoolsService.update(user, updateSchoolDto);
  }
}
