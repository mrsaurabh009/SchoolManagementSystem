import { Column, Entity, Index } from 'typeorm';
import { BaseEntity } from './base.entity';

@Entity({ name: 'roles' })
export class RoleEntity extends BaseEntity {
  // NULL for platform roles like SUPER_ADMIN.
  @Index()
  @Column({ name: 'school_id', type: 'uuid', nullable: true })
  schoolId!: string | null;

  @Index()
  @Column({ type: 'text' })
  code!: string;

  @Column({ type: 'text' })
  name!: string;

  // platform | school
  @Column({ type: 'text' })
  scope!: string;
}
