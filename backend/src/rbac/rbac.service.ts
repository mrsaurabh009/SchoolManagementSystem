import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { PermissionEntity } from '../database/entities/permission.entity';
import { RolePermissionEntity } from '../database/entities/role-permission.entity';
import { RoleEntity } from '../database/entities/role.entity';
import { UserRoleEntity } from '../database/entities/user-role.entity';

@Injectable()
export class RbacService {
  constructor(
    @InjectRepository(UserRoleEntity) private readonly userRolesRepo: Repository<UserRoleEntity>,
    @InjectRepository(RoleEntity) private readonly rolesRepo: Repository<RoleEntity>,
    @InjectRepository(RolePermissionEntity)
    private readonly rolePermissionsRepo: Repository<RolePermissionEntity>,
    @InjectRepository(PermissionEntity) private readonly permissionsRepo: Repository<PermissionEntity>,
  ) {}

  async getUserRolesAndPermissions(input: {
    userId: string;
    schoolId: string | null;
  }): Promise<{ roles: string[]; permissions: string[] }> {
    const userRoles = await this.userRolesRepo.find({ where: { userId: input.userId } });
    const roleIds = userRoles.map((ur) => ur.roleId);

    if (roleIds.length === 0) {
      return { roles: [], permissions: [] };
    }

    const rolesRaw = await this.rolesRepo.find({ where: { id: In(roleIds) } });

    // Enforce platform-vs-tenant scope separation.
    const roles = rolesRaw.filter((r) => {
      if (!input.schoolId) {
        return r.scope === 'platform';
      }
      return r.scope === 'school' && r.schoolId === input.schoolId;
    });

    const filteredRoleIds = roles.map((r) => r.id);
    if (filteredRoleIds.length === 0) {
      return { roles: [], permissions: [] };
    }

    const rolePermissions = await this.rolePermissionsRepo.find({
      where: { roleId: In(filteredRoleIds) },
    });
    const permissionIds = rolePermissions.map((rp) => rp.permissionId);

    if (permissionIds.length === 0) {
      return { roles: roles.map((r) => r.code), permissions: [] };
    }

    const permissions = await this.permissionsRepo.find({ where: { id: In(permissionIds) } });

    return {
      roles: roles.map((r) => r.code),
      permissions: permissions.map((p) => p.key),
    };
  }
}
