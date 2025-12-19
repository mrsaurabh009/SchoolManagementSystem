import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ModuleEntity } from '../database/entities/module.entity';
import { PlanModuleEntity } from '../database/entities/plan-module.entity';
import { SubscriptionEntity } from '../database/entities/subscription.entity';
import { TenantModule } from '../tenant/tenant.module';
import { FeatureGateGuard } from './feature-gate.guard';
import { FeatureGateService } from './feature-gate.service';

@Module({
  imports: [
    TenantModule,
    TypeOrmModule.forFeature([SubscriptionEntity, PlanModuleEntity, ModuleEntity]),
  ],
  providers: [FeatureGateService, FeatureGateGuard],
  exports: [FeatureGateService, FeatureGateGuard],
})
export class FeatureGateModule {}
