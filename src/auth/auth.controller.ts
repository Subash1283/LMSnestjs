import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { RegisterUserDto } from "src/module/user/dto/user.dto";
import { LoginUserDto } from "src/module/user/dto/login.dto";

@Controller('auth')
export class authController{
    constructor(
        private readonly authService:AuthService
    ){}    
    
    @Post('register')
    register(@Body()RegisterUserDto:RegisterUserDto){
        return this.authService.register(RegisterUserDto);
    }
    @Post('login')
     login(@Body()LoginUserDto:LoginUserDto){
        return this.authService.login(LoginUserDto);
    }
}