import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { RegisterService } from './register.service';
import { CreateRegisterDto } from './dto/create-register.dto';
import { UpdateRegisterDto } from './dto/update-register.dto';
import { Public } from '@/decorator/customize';
import { MailerService } from '@nestjs-modules/mailer';

@Controller('register')
export class RegisterController {
  constructor(private readonly registerService: RegisterService) {}

  @Post('create')
  @Public()
  create(@Body() createRegisterDto: CreateRegisterDto) {
    return this.registerService.create(createRegisterDto);
  }

  @Get()
  findAll() {
    return this.registerService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.registerService.findOne(+id);
  }

  @Patch('edit')
  @Public()
  update(@Body() updateRegisterDto: UpdateRegisterDto) {
    return this.registerService.update(updateRegisterDto);
  }

  @Delete('delete')
  @Public()
  remove(@Body() updateRegisterDto: UpdateRegisterDto) {
    return this.registerService.remove(updateRegisterDto);
  }

  @Post('register-wifi')
  @Public()
  handleRegisterWifi(@Body() createRegisterDto: CreateRegisterDto) {
    return this.registerService.handleRegisterWifi(createRegisterDto);
  }
}
