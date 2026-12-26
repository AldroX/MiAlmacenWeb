import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  private readonly logger = new Logger(JwtStrategy.name);

  constructor(configService: ConfigService) {
    const secret = configService.get<string>('JWT_SECRET');

    if (!secret) {
      throw new Error('JWT_SECRET no está definido. Verifica backend/.env');
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
    });
  }

  validate(payload: { id: string; email: string; role: string }) {
    this.logger.log(
      `JWT payload validated (id: ${Boolean(payload.id)}, email: ${Boolean(payload.email)}, role: ${Boolean(payload.role)})`,
    );

    return {
      userId: payload.id,
      email: payload.email,
      role: payload.role,
    };
  }
}
