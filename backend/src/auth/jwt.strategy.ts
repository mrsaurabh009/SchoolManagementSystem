import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import type { AuthenticatedUser, JwtPayload } from './auth.types';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET', ''),
    });
  }

  validate(payload: JwtPayload): AuthenticatedUser {
    const roles = payload.roles ?? [];
    const permissions = payload.permissions ?? [];
    const schoolId = payload.school_id ?? null;

    const isSuperAdmin = Boolean(payload.is_super_admin) || (!schoolId && roles.includes('SUPER_ADMIN'));

    return {
      userId: payload.sub,
      schoolId,
      roles,
      permissions,
      isSuperAdmin,
      raw: payload,
    };
  }
}
