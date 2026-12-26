import {
  ExecutionContext,
  Injectable,
  Logger,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';
import { RATE_LIMIT_KEY, RateLimitConfig } from '../decorators/rate-limit.decorator';
import { RateLimiterService } from '../services/rate-limiter.service';

@Injectable()
export class RateLimitGuard {
  private readonly logger = new Logger(RateLimitGuard.name);

  constructor(
    private reflector: Reflector,
    private rateLimiterService: RateLimiterService,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const config = this.reflector.get<RateLimitConfig>(
      RATE_LIMIT_KEY,
      context.getHandler(),
    );

    if (!config) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const ip = request.ip ?? request.connection?.remoteAddress ?? 'unknown';
    const key = `${ip}:${request.route?.path ?? request.url}`;

    const result = this.rateLimiterService.checkLimit(
      key,
      config.maxAttempts,
      config.windowMs,
    );

    if (!result.allowed) {
      this.logger.warn(
        `Rate limit exceeded for ${key}. Reset at ${new Date(
          result.resetTime,
        ).toISOString()}`,
      );
      throw new Error(
        config.message ||
          `Demasiados intentos. Intenta nuevamente en ${Math.ceil(
            (result.resetTime - Date.now()) / 1000,
          )} segundos.`,
      );
    }

    return true;
  }
}
