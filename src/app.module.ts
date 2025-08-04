// src/app.module.ts

import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './modules/users/users.module';
import { SchedulesModule } from './modules/schedules/schedules.module';

@Module({
      imports: [
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost/taskmanager'),
    // Feature modules
    UsersModule,
    SchedulesModule,
  ],
})
export class AppModule {}
