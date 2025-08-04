import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateRegisterDto } from './dto/create-register.dto';
import { UpdateRegisterDto } from './dto/update-register.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Register } from './schemas/register.schemas';
import { Model } from 'mongoose';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class RegisterService {
  constructor(
    @InjectModel(Register.name)
    private registerModel: Model<Register>,
    private readonly mailerService: MailerService,
  ) {}

  async create(createRegisterDto: CreateRegisterDto) {
    const { name, address, number } = createRegisterDto;

    const wifi = await this.registerModel.create({
      name,
      address,
      number,
    });
    return {
      _id: wifi._id,
    };
  }

  async update(updateRegisterDto: UpdateRegisterDto) {
    const _id = updateRegisterDto;
    try {
      return this.registerModel.updateOne(
        {
          _id: updateRegisterDto._id,
        },
        {
          ...updateRegisterDto,
        },
      );
    } catch (error) {
      return 'Error edit !';
    }
  }

  async remove(updateRegisterDto: UpdateRegisterDto) {
    const _id = updateRegisterDto;

    console.log('_id', _id);

    try {
      await this.registerModel.deleteOne({ _id });
      return { message: 'Document successfully deleted' };
    } catch (error) {
      return 'Error delete !';
    }
  }

  findAll() {
    return `This action returns all register`;
  }

  findOne(id: number) {
    return `This action returns a #${id} register`;
  }

  // async handleRegisterWifi(createRegisterDto: CreateRegisterDto) {
  //   const { name, number, address } = createRegisterDto;

  //   //send email
  //   this.mailerService.sendMail({
  //     to: 'thanhdatjava@gmail.com', // list of receivers
  //     subject:
  //       'Cảm ơn bạn đã đang ký thông tin lắp đặt wifi @thanhdatviettelcodo', // Subject line
  //     template: 'register-wifi',
  //     context: {
  //       name: name,
  //       address: address,
  //       activationCode: number,
  //     },
  //   });
  //   //trả ra phản hồi
  //   return {
  //     // _id: registerWifi._id,
  //   };
  // }

  async handleRegisterWifi(createRegisterDto: CreateRegisterDto) {
    const { name, address, number } = createRegisterDto;

    // Lưu vào database
    const wifi = await this.registerModel.create({
      name,
      address,
      number,
    });

    // Gửi email cảm ơn
    await this.mailerService.sendMail({
      to: 'thanhdatjava@gmail.com',
      subject: 'Bạn vừa có đơn hàng đấu nối cố định @thanhdatviettelcodo',
      template: 'register-wifi', // tên file template .hbs hoặc .pug trong thư mục views
      context: {
        name,
        address,
        activationCode: number,
      },
    });

    // Trả về kết quả
    return {
      _id: wifi._id,
    };
  }
}
