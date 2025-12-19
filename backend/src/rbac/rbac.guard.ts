import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import { PERMISSIONS_KEY } from './permissions.decorator';
import type { AuthenticatedUser } from '../auth/auth.types';

@Injectable()
export class RbacGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<string[]>(PERMISSIONS_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // No RBAC metadata => no RBAC enforcement.
    if (!required || required.length === 0) {
      return true;
    }

    const req = context.switchToHttp().getRequest<Request>();
    const user = req.user as AuthenticatedUser | undefined;

    if (!user) {
      throw new ForbiddenException('Missing authenticated user');
    }

    if (user.isSuperAdmin) {
      return true;
    }

    const granted = new Set(user.permissions ?? []);
    const ok = required.every((perm) => granted.has(perm));

    if (!ok) {
      throw new ForbiddenException('Missing required permission');
    }

    return true;
  }
}
