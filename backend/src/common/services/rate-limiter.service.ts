import {
  Injectable,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';

@Injectable()
export class RateLimiterService {
  private readonly logger = new Logger(RateLimiterService.name);
  private attempts = new Map<
    string,
    { count: number; firstAttempt: number }
  >();

  checkLimit(
    key: string,
    maxAttempts: number,
    windowMs: number,
  ): { allowed: boolean; remaining: number; resetTime: number } {
    const now = Date.now();
    const record = this.attempts.get(key);

    if (!record || now - record.firstAttempt > windowMs) {
      // Window expired or no record yet, start fresh
      this.attempts.set(key, { count: 1, firstAttempt: now });
      return {
        allowed: true,
        remaining: maxAttempts - 1,
        resetTime: now + windowMs,
      };
    }

    if (record.count >= maxAttempts) {
      return {
        allowed: false,
        remaining: 0,
        resetTime: record.firstAttempt + windowMs,
      };
    }

    record.count++;
    return {
      allowed: true,
      remaining: maxAttempts - record.count,
      resetTime: record.firstAttempt + windowMs,
    };
  }

  reset(key: string) {
    this.attempts.delete(key);
  }
}
