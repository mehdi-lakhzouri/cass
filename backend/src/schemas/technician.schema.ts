import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export enum MaintenanceType {
  COMPANY = 'company',
  SOLO = 'solo',
}

@Schema({ timestamps: true })
export class Technician extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true, enum: MaintenanceType })
  maintenance_type: MaintenanceType;
}

export const TechnicianSchema = SchemaFactory.createForClass(Technician);
