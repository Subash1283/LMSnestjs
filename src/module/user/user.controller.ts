import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './user.service';
import { RegisterUserDto } from './dto/user.dto';
import { LoginUserDto } from './dto/login.dto';

@Controller('user')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  register(@Body() dto: RegisterUserDto) {
    return this.usersService.register(dto);
  }

  @Post('login')
  login(@Body() dto: LoginUserDto) {
    return this.usersService.login(dto);
  }
}
