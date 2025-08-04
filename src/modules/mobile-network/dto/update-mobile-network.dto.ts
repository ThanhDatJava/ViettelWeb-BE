import { PartialType } from '@nestjs/mapped-types';
import { CreateMobileNetworkDto } from './create-mobile-network.dto';
import { IsIn, IsMongoId, IsNotEmpty, IsOptional } from 'class-validator';

export class UpdateMobileNetworkDto extends PartialType(
  CreateMobileNetworkDto,
) {
  @IsMongoId({ message: '_id không hợp lệ' })
  @IsNotEmpty({ message: '_id không được để trống' })
  _id: string;

  @IsOptional()
  goicuoc: string;

  @IsOptional()
  gia: string;

  @IsOptional()
  tinhnang: string;

  @IsOptional({ message: 'Tính năng không được để trống' })
  @IsIn(['data', 'combo', 'dacbiet'], {
    message: 'Tính năng phải là một trong các giá trị: Data, Combo, Đặc Biệt ',
  })
  type: string;

  @IsOptional()
  internalnetwork: string;

  @IsOptional()
  offline: string;

  @IsOptional()
  mybox: string;

  @IsOptional()
  image: string;
}
