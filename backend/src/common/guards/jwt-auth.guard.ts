import { ExecutionContext, Injectable, Logger } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';
import { Observable } from 'rxjs';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

@Injectable()
export class JwAuthGuard extends AuthGuard('jwt') {
  private readonly logger = new Logger(JwAuthGuard.name);

  constructor(private reflector: Reflector) {
    super();
  }

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) return true;

    return super.canActivate(context);
  }

  handleRequest<TUser = any>(
    err: any,
    user: any,
    info: any,
    context: ExecutionContext,
    status?: any,
  ): TUser {
    const request = context.switchToHttp().getRequest<{
      method?: string;
      originalUrl?: string;
      url?: string;
    }>();
    const endpoint = `${request.method ?? 'UNKNOWN'} ${request.originalUrl ?? request.url ?? 'unknown endpoint'}`;

    if (err || !user) {
      const reason =
        err instanceof Error
          ? `${err.name}: ${err.message}`
          : info instanceof Error
            ? `${info.name}: ${info.message}`
            : typeof info === 'string'
              ? info
              : 'No authentication details provided';
      this.logger.warn(
        `JWT authentication rejected for ${endpoint}: ${reason}`,
      );
    } else {
      this.logger.log(`JWT authentication succeeded for ${endpoint}`);
    }

    return super.handleRequest<TUser>(err, user, info, context, status);
  }
}
