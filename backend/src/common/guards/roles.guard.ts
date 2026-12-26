import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  private readonly logger = new Logger(RolesGuard.name);

  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.get<string[]>('roles', context.getHandler());
    if (!roles) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      this.logger.warn('Acceso denegado: usuario no autenticado');
      return false;
    }

    const userRole = user.role ?? user.rol ?? String(user.role);

    if (!roles.includes(userRole)) {
      this.logger.warn(
        `Acceso denegado: usuario ${
          user.userId ?? user.id
        } con rol "${userRole}" no tiene permiso. Roles requeridos: ${roles.join(
          ', ',
        )}`,
      );
      return false;
    }

    return true;
  }
}
