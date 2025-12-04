import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/register.dto';
import bcryp from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}
  async registerUser(registerDto: RegisterDto) {
    const hash = await bcryp.hash(registerDto.password, 10);

    const user = await this.userService.createUser({
      ...registerDto,
      password: hash,
    });
    console.log(user);

    return {};
  }
}
