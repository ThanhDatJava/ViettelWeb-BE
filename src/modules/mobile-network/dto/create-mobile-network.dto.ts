import { IsIn, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateMobileNetworkDto {
  @IsNotEmpty({ message: 'Gói cước không được để trống' })
  goicuoc: string;

  @IsNotEmpty({ message: 'Giá không được để trống' })
  gia: string;

  @IsNotEmpty({ message: 'Tính năng không được để trống' })
  tinhnang: string;

  @IsNotEmpty({ message: 'Tính năng không được để trống' })
  @IsIn(['data', 'combo', 'dacbiet'], {
    message: 'Tính năng phải là một trong các giá trị: Data, Combo, Đặc Biệt ',
  })
  type: string;

  @IsNotEmpty({ message: 'Tính năng gọi nội mạng không được để trống' })
  internalnetwork: string;

  @IsNotEmpty({ message: 'Tính năng gọi ngoại mạng không được để trống' })
  offline: string;

  @IsNotEmpty({ message: 'Tính năng lưu trữ mybox không được để trống' })
  mybox: string;

  @IsOptional()
  image: string;
}
