import { ForbiddenException, Inject, Injectable, Scope } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import type { Request } from 'express';
import type { AuthenticatedUser } from '../auth/auth.types';

@Injectable({ scope: Scope.REQUEST })
export class TenantContextService {
  constructor(@Inject(REQUEST) private readonly request: Request) {}

  get user(): AuthenticatedUser {
    return this.request.user as AuthenticatedUser;
  }

  get userId(): string {
    return this.user.userId;
  }

  get schoolId(): string | null {
    return this.user.schoolId;
  }

  get isSuperAdmin(): boolean {
    return this.user.isSuperAdmin;
  }

  /**
   * Use for tenant-scoped operations. Super Admin endpoints should avoid calling this
   * unless they are intentionally operating within a tenant.
   */
  requireSchoolId(): string {
    if (!this.schoolId) {
      throw new ForbiddenException('Tenant context missing school_id');
    }
    return this.schoolId;
  }
}
