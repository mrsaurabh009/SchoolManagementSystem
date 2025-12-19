import { Column, Entity, Index } from 'typeorm';
import { BaseEntity } from './base.entity';

@Entity({ name: 'schools' })
export class SchoolEntity extends BaseEntity {
  @Column({ type: 'text' })
  name!: string;

  @Index({ unique: true })
  @Column({ type: 'text' })
  code!: string;

  @Column({ type: 'text', default: 'active' })
  status!: string;

  @Column({ type: 'text', nullable: true })
  timezone!: string | null;
}
