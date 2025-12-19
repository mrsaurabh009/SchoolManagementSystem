import { Column, Entity, Index } from 'typeorm';
import { BaseEntity } from './base.entity';

@Entity({ name: 'plans' })
export class PlanEntity extends BaseEntity {
  @Index({ unique: true })
  @Column({ type: 'text' })
  code!: string;

  @Column({ type: 'text' })
  name!: string;

  @Column({ name: 'billing_cycle', type: 'text' })
  billingCycle!: string;

  @Column({ name: 'price_amount', type: 'numeric', precision: 12, scale: 2 })
  priceAmount!: string;

  @Column({ type: 'text', default: 'INR' })
  currency!: string;

  @Column({ name: 'student_limit', type: 'int', nullable: true })
  studentLimit!: number | null;

  @Column({ name: 'support_level', type: 'text', nullable: true })
  supportLevel!: string | null;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive!: boolean;
}
