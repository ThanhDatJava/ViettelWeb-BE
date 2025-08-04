import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type RegisterDocument = HydratedDocument<Register>;

@Schema({ timestamps: true })
export class Register {
  @Prop()
  name: string;

  @Prop()
  number: string;

  @Prop()
  address: string;
}

export const RegisterSchema = SchemaFactory.createForClass(Register);
