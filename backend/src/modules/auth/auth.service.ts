import { Injectable, Logger, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { RegisterDto } from './dto/register.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prismaService: PrismaService,
    private jwtService: JwtService,
    private userService: UserService,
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

    const hashedPassword = await bcrypt.hash(registerDto.password, 12);

    await this.prismaService.user.create({
      data: {
        ...registerDto,
        password: hashedPassword,
      },
    });
    return { message: 'User registered successfully' };
  }

  async forgotPassword(email: string) {
    const user = await this.prismaService.user.findUnique({
      where: { email },
    });

    // Always return success to prevent email enumeration
    if (!user) {
      return { message: 'Si el correo existe, recibirás instrucciones para restablecer tu contraseña' };
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await this.prismaService.user.update({
      where: { id: user.id },
      data: {
        resetPasswordToken: resetToken,
        resetPasswordExpires,
      },
    });

    this.logger.log(`Password reset token generated for user ${user.id}`);

    // In production, send this token via email. For now, return it.
    return {
      message: 'Si el correo existe, recibirás instrucciones para restablecer tu contraseña',
      resetToken, // Remove in production, send via email instead
    };
  }

  async resetPassword(token: string, password: string) {
    const user = await this.prismaService.user.findFirst({
      where: {
        resetPasswordToken: token,
        resetPasswordExpires: {
          gt: new Date(),
        },
      },
    });

    if (!user) {
      throw new UnauthorizedException('Token inválido o expirado');
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await this.prismaService.user.update({
      where: { id: user.id },
      data: {
        password: hashedPassword,
        resetPasswordToken: null,
        resetPasswordExpires: null,
      },
    });

    this.logger.log(`Password reset completed for user ${user.id}`);

    return { message: 'Contraseña restablecida exitosamente' };
  }
}
