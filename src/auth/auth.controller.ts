import { Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService:AuthService){}
  @Post('/register')
  createUser() {
    const user = this.authService.createUser();
    return user;
  }
}
