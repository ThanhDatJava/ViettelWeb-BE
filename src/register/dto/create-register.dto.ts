import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateRegisterDto {
  @IsNotEmpty({ message: 'Tên không được để trống' })
  name: string;

  @IsNotEmpty({ message: 'Số điện thoại không được để trống' })
  number: string;

  @IsNotEmpty({ message: 'Địa chỉ không được để trống' })
  address: string;
}
