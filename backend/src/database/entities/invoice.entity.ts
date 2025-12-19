import { Column, Entity, Index } from 'typeorm';
import { TenantEntity } from './tenant.entity';

@Entity({ name: 'invoices' })
@Index(['schoolId', 'invoiceNo'], { unique: true })
export class InvoiceEntity extends TenantEntity {
  @Column({ name: 'subscription_id', type: 'uuid' })
  subscriptionId!: string;

  @Column({ name: 'invoice_no', type: 'text' })
  invoiceNo!: string;

  @Column({ type: 'text' })
  status!: string;

  @Column({ name: 'amount_due', type: 'numeric', precision: 12, scale: 2 })
  amountDue!: string;

  @Column({ type: 'text', default: 'INR' })
  currency!: string;

  @Column({ name: 'due_date', type: 'date' })
  dueDate!: string;

  @Column({ name: 'paid_at', type: 'timestamptz', nullable: true })
  paidAt!: Date | null;
}
