import { PartialType } from '@nestjs/mapped-types';
import { CreateRegisterDto } from './create-register.dto';

import { IsMongoId, IsNotEmpty, IsOptional } from 'class-validator';
export class UpdateRegisterDto extends PartialType(CreateRegisterDto) {
  @IsMongoId({ message: '_id không hợp lệ' })
  @IsNotEmpty({ message: '_id không được để trống' })
  _id: string;

  @IsOptional()
  name: string;

  @IsOptional()
  address: string;

  @IsOptional()
  number: string;
}
