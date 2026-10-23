import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { RegisterDto } from './dto/register.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prismaService: PrismaService,
    private jwtService: JwtService,
  ) {}

  async singIn(user: LoginDto) {
    this.logger.log('Login attempt received');

    const foundUser = await this.prismaService.user.findUnique({
      where: {
        email: user.email,
      },
    });

    if (!foundUser) {
      this.logger.warn('Login rejected: user not found');
      throw new UnauthorizedException('Credenciales inválidas');
    }

    this.logger.log('Login user lookup succeeded');

    const isPasswordValid = await bcrypt.compare(
      user.password,
      foundUser.password,
    );

    if (!isPasswordValid) {
      this.logger.warn('Login rejected: password mismatch');
      throw new UnauthorizedException('Credenciales inválidas');
    }

    this.logger.log('Login password verification succeeded');

    const payload = {
      id: foundUser.id,
      username: foundUser.email,
      role: foundUser.role,
    };
    const access_token = await this.jwtService.signAsync(payload);

    this.logger.log('Login succeeded: access token issued');
    return { access_token };
  }

  async register(registerDto: RegisterDto) {
    const user = await this.prismaService.user.findUnique({
      where: {
        email: registerDto.email,
      },
    });
    if (user) {
      throw new Error('User already exists');
    }
    await this.prismaService.user.create({
      data: registerDto,
    });
    return { message: 'User registered successfully' };
  }
}
