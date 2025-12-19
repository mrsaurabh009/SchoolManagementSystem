import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { databaseConfig } from './config/database.config';
import { FeatureGateModule } from './feature-gate/feature-gate.module';
import { RbacModule } from './rbac/rbac.module';
import { TenantModule } from './tenant/tenant.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot(databaseConfig),
    TenantModule,
    AuthModule,
    RbacModule,
    FeatureGateModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
