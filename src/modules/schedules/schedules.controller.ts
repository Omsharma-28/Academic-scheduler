import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { SchedulesService } from './schedules.service';

@Controller('schedules')
export class SchedulesController {
  constructor(private readonly schedulesService: SchedulesService) {}

  @Post()
  async create(
    @Body('title') title: string,
    @Body('date') date: string, // should parse to Date
    @Body('description') description?: string,
    @Body('userId') userId?: string
  ) {
    return this.schedulesService.create(title, new Date(date), description, userId);
  }

  @Get()
  async findAll() {
    return this.schedulesService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return this.schedulesService.findById(id);
  }
}
