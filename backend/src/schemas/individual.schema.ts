import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Individual extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true })
  system_capacity_kwp: number;

  @Prop({ required: true })
  has_battery: boolean;

  @Prop({ required: true })
  address: string;
}

export const IndividualSchema = SchemaFactory.createForClass(Individual);
