import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Farmer extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop()
  farm_location?: string;

  @Prop()
  farm_type?: string;

  @Prop()
  irrigation_method?: string;
}

export const FarmerSchema = SchemaFactory.createForClass(Farmer);
