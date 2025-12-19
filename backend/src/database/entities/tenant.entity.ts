import { Column, Index } from 'typeorm';
import { BaseEntity } from './base.entity';

export abstract class TenantEntity extends BaseEntity {
  @Index()
  @Column({ name: 'school_id', type: 'uuid' })
  schoolId!: string;
}
