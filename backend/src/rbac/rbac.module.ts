import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PermissionEntity } from '../database/entities/permission.entity';
import { RolePermissionEntity } from '../database/entities/role-permission.entity';
import { RoleEntity } from '../database/entities/role.entity';
import { UserRoleEntity } from '../database/entities/user-role.entity';
import { RbacGuard } from './rbac.guard';
import { RbacService } from './rbac.service';

@Module({
  imports: [TypeOrmModule.forFeature([UserRoleEntity, RoleEntity, RolePermissionEntity, PermissionEntity])],
  providers: [RbacGuard, RbacService],
  exports: [RbacGuard, RbacService],
})
export class RbacModule {}
