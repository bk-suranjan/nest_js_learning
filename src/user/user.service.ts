import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { RegisterDto } from 'src/auth/dto/register.dto';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}
  async createUser(registerDto: RegisterDto) {
    const user = await this.userModel.create({
      fname: registerDto.fname,
      lname: registerDto.lname,
      password: registerDto.password,
      email: registerDto.email,
    });

    return user;
  }
}
