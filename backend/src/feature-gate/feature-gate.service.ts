import { ForbiddenException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, IsNull, MoreThan, Repository } from 'typeorm';
import { ModuleEntity } from '../database/entities/module.entity';
import { PlanModuleEntity } from '../database/entities/plan-module.entity';
import { SubscriptionEntity } from '../database/entities/subscription.entity';
import { TenantContextService } from '../tenant/tenant-context.service';

@Injectable()
export class FeatureGateService {
  constructor(
    private readonly tenantContext: TenantContextService,
    @InjectRepository(SubscriptionEntity)
    private readonly subscriptionsRepo: Repository<SubscriptionEntity>,
    @InjectRepository(PlanModuleEntity)
    private readonly planModulesRepo: Repository<PlanModuleEntity>,
    @InjectRepository(ModuleEntity)
    private readonly modulesRepo: Repository<ModuleEntity>,
  ) {}

  async assertModulesEnabled(requiredModuleKeys: string[]): Promise<void> {
    if (requiredModuleKeys.length === 0) {
      return;
    }

    // Super Admin is platform-scoped; feature gating is for tenant-scoped modules.
    if (this.tenantContext.isSuperAdmin) {
      return;
    }

    const schoolId = this.tenantContext.requireSchoolId();

    // Subscription must be active/trial, not locked, and not expired.
    const subscription = await this.subscriptionsRepo.findOne({
      where: {
        schoolId,
        lockedAt: IsNull(),
        endsAt: MoreThan(new Date()),
        status: In(['active', 'trial']),
      },
      order: { endsAt: 'DESC' },
    });

    if (!subscription) {
      throw new ForbiddenException('Subscription inactive or expired');
    }

    // Resolve module IDs for keys.
    const modules = await this.modulesRepo.find({ where: { key: In(requiredModuleKeys) } });
    const moduleIdByKey = new Map(modules.map((m) => [m.key, m.id]));

    // If a module key is unknown, deny by default.
    for (const key of requiredModuleKeys) {
      if (!moduleIdByKey.has(key)) {
        throw new ForbiddenException(`Module not recognized: ${key}`);
      }
    }

    const entitlements = await this.planModulesRepo.find({
      where: {
        planId: subscription.planId,
        moduleId: In(requiredModuleKeys.map((k) => moduleIdByKey.get(k)!)),
        isEnabled: true,
      },
    });

    const enabledModuleIds = new Set(entitlements.map((e) => e.moduleId));

    for (const key of requiredModuleKeys) {
      const moduleId = moduleIdByKey.get(key)!;
      if (!enabledModuleIds.has(moduleId)) {
        throw new ForbiddenException(`Module disabled by plan: ${key}`);
      }
    }
  }
}
