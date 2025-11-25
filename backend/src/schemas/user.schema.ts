import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export enum UserRole {
  FARMER = 'FARMER',
  INDIVIDUAL = 'INDIVIDUAL',
  TECHNICIAN = 'TECHNICIAN',
  ADMIN = 'ADMIN',
}

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ required: true })
  full_name: string;

  @Prop({ required: true, unique: true })
  phone_number: string;

  @Prop()
  email?: string;

  @Prop({ required: true, enum: UserRole })
  role: UserRole;

  @Prop()
  otp?: string;

  @Prop()
  otpExpiry?: Date;

  @Prop({ default: false })
  isVerified: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);
