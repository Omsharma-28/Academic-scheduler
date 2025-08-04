import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Schedule extends Document {
  @Prop({ required: true })
  title: string;

  @Prop()
  description: string;

  @Prop({ required: true })
  date: Date;

  @Prop()
  userId: string; // Reference to User, can be a string or ObjectId. Adjust as needed.
}

export const ScheduleSchema = SchemaFactory.createForClass(Schedule);
