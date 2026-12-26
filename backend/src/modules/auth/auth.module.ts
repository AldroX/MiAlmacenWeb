import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from '../../prisma/prisma.module';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './strategies/jwt.strategy';
import { UserModule } from '../user/user.module';
import { RateLimiterService } from '../../common/services/rate-limiter.service';
import { RateLimitGuard } from '../../common/guards/rate-limit.guard';

@Module({
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, RateLimiterService, RateLimitGuard],
  imports: [
    PassportModule,
    PrismaModule,
    UserModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1h' },
      }),
    })
  ],
})
export class AuthModule {}
