import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { SignupDto } from './dto/SignUpDto.dto';
import { UserService } from '../user/user.service';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/LoginDto.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async signUp(dto: SignupDto) {
    const existing = await this.userService.findByEmail(dto.email);

    if (existing) {
      throw new ConflictException('Email Already Exist');
    }

    const hashPass = await bcrypt.hash(dto.password, 10);

    const user = await this.userService.createUser({
      name: dto.fullName,
      email: dto.email,
      password: hashPass,
    });

    return {
      message: 'User Registered Successfully',
    };
  }

  async login(dto: LoginDto) {
    const user = await this.userService.findByEmail(dto.email);

    if (!user || !user.password) {
      throw new UnauthorizedException('Invalid Username or Password');
    }

    const isMatch = await bcrypt.compare(dto.password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException('Invalid Password');
    }

    const jwtContent = {
      sub: user.id,
      email: user.email,
    };

    const access_token = await this.jwtService.signAsync(jwtContent);
    const { password, ...safeUser } = user;

    return {
      message: 'Login successful',
      user: safeUser,
      access_token,
    };
  }
}
