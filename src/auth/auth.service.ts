import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
    createUser(){
        return {message:'User created... from service'}
    }
}
