import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Schedule } from './schedule.schema';

@Injectable()
export class SchedulesService {
  constructor(@InjectModel(Schedule.name) private scheduleModel: Model<Schedule>) {}

  async create(title: string, date: Date, description?: string, userId?: string): Promise<Schedule> {
    const newSchedule = new this.scheduleModel({ title, date, description, userId });
    return newSchedule.save();
  }

  async findAll(): Promise<Schedule[]> {
    return this.scheduleModel.find().exec();
  }

  async findById(id: string): Promise<Schedule | null> {
    return this.scheduleModel.findById(id).exec();
  }

  // Add more methods as needed, e.g., update, delete
}
