import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { UserEntity } from '../database/entities/user.entity';
import { RbacService } from '../rbac/rbac.service';

interface LoginDto {
  identifier: string;
  password: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly rbacService: RbacService,
    @InjectRepository(UserEntity) private readonly usersRepo: Repository<UserEntity>,
  ) {}

  async login(dto: LoginDto): Promise<{ access_token: string }> {
    const identifier = dto.identifier.trim().toLowerCase();

    const user = await this.usersRepo.findOne({
      where: [{ email: identifier }, { phone: identifier }],
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const ok = await bcrypt.compare(dto.password, user.passwordHash);
    if (!ok) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const { roles, permissions } = await this.rbacService.getUserRolesAndPermissions({
      userId: user.id,
      schoolId: user.schoolId,
    });

    const payload = {
      sub: user.id,
      school_id: user.schoolId,
      roles,
      permissions,
      is_super_admin: !user.schoolId && roles.includes('SUPER_ADMIN'),
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
