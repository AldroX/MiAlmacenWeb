import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, HttpStatus, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/forgot-password.dto';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { Public } from '../../common/decorators/public.decorator';
import { RateLimit } from '../../common/decorators/rate-limit.decorator';
import { RateLimitGuard } from '../../common/guards/rate-limit.guard';
import { Request } from 'express';

interface AuthenticatedRequest extends Request {
  user: {
    userId: string;
  };
}

@Controller('auth')
@ApiTags('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  
  @ApiBody({type:LoginDto})
  @Post('login')
  @Public()
  @UseGuards(RateLimitGuard)
  @RateLimit({ maxAttempts: 5, windowMs: 60 * 1000, message: 'Demasiados intentos de inicio de sesión. Intenta nuevamente en un minuto.' })
  async Login(
    @Body() loginDto: LoginDto
  ) {
    return this.authService.singIn(loginDto);
  }

  @ApiBody({type:RegisterDto})
  @Post('register')
  @Public()
  @UseGuards(RateLimitGuard)
  @RateLimit({ maxAttempts: 3, windowMs: 60 * 1000, message: 'Demasiados registros. Intenta nuevamente en un minuto.' })
  async Register(
    @Body() registerDto: RegisterDto
  ) {
    return this.authService.register(registerDto);
  }

  @Post('forgot-password')
  @Public()
  @UseGuards(RateLimitGuard)
  @RateLimit({ maxAttempts: 3, windowMs: 60 * 1000, message: 'Demasiadas solicitudes de recuperación. Intenta nuevamente en un minuto.' })
  async ForgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) {
    return this.authService.forgotPassword(forgotPasswordDto.email);
  }

  @Post('reset-password')
  @Public()
  @UseGuards(RateLimitGuard)
  @RateLimit({ maxAttempts: 5, windowMs: 60 * 1000, message: 'Demasiados intentos de restablecimiento. Intenta nuevamente en un minuto.' })
  async ResetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    return this.authService.resetPassword(resetPasswordDto.token, resetPasswordDto.password);
  }
}
