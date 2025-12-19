import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema20251219160000 implements MigrationInterface {
  name = 'InitialSchema20251219160000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('CREATE EXTENSION IF NOT EXISTS "pgcrypto"');

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS schools (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        name text NOT NULL,
        code text NOT NULL UNIQUE,
        status text NOT NULL DEFAULT 'active',
        timezone text NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      );
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS modules (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        key text NOT NULL UNIQUE,
        name text NOT NULL,
        description text NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      );
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS plans (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        code text NOT NULL UNIQUE,
        name text NOT NULL,
        billing_cycle text NOT NULL,
        price_amount numeric(12,2) NOT NULL,
        currency text NOT NULL DEFAULT 'INR',
        student_limit int NULL,
        support_level text NULL,
        is_active boolean NOT NULL DEFAULT true,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      );
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS plan_modules (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        plan_id uuid NOT NULL REFERENCES plans(id) ON DELETE CASCADE,
        module_id uuid NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
        is_enabled boolean NOT NULL DEFAULT true,
        config jsonb NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT uq_plan_modules_plan_module UNIQUE (plan_id, module_id)
      );
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS subscriptions (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
        plan_id uuid NOT NULL REFERENCES plans(id),
        status text NOT NULL,
        starts_at timestamptz NOT NULL,
        ends_at timestamptz NOT NULL,
        auto_renew boolean NOT NULL DEFAULT false,
        locked_at timestamptz NULL,
        metadata jsonb NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      );
    `);

    await queryRunner.query('CREATE INDEX IF NOT EXISTS idx_subscriptions_school_status ON subscriptions (school_id, status)');

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS invoices (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
        subscription_id uuid NOT NULL REFERENCES subscriptions(id) ON DELETE CASCADE,
        invoice_no text NOT NULL,
        status text NOT NULL,
        amount_due numeric(12,2) NOT NULL,
        currency text NOT NULL DEFAULT 'INR',
        due_date date NOT NULL,
        paid_at timestamptz NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT uq_invoices_school_invoice_no UNIQUE (school_id, invoice_no)
      );
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS payments (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
        invoice_id uuid NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
        provider text NOT NULL,
        provider_payment_id text NULL,
        status text NOT NULL,
        amount numeric(12,2) NOT NULL,
        paid_at timestamptz NULL,
        raw_payload jsonb NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      );
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS users (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        school_id uuid NULL REFERENCES schools(id) ON DELETE SET NULL,
        email text NULL,
        phone text NULL,
        password_hash text NOT NULL,
        status text NOT NULL DEFAULT 'active',
        last_login_at timestamptz NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      );
    `);
    await queryRunner.query('CREATE INDEX IF NOT EXISTS idx_users_school_id ON users (school_id)');
    await queryRunner.query('CREATE INDEX IF NOT EXISTS idx_users_email ON users (email)');
    await queryRunner.query('CREATE INDEX IF NOT EXISTS idx_users_phone ON users (phone)');

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS roles (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        school_id uuid NULL REFERENCES schools(id) ON DELETE CASCADE,
        code text NOT NULL,
        name text NOT NULL,
        scope text NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      );
    `);
    await queryRunner.query('CREATE INDEX IF NOT EXISTS idx_roles_school_id ON roles (school_id)');
    await queryRunner.query('CREATE INDEX IF NOT EXISTS idx_roles_code ON roles (code)');

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS permissions (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        key text NOT NULL UNIQUE,
        description text NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      );
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS role_permissions (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        role_id uuid NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
        permission_id uuid NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT uq_role_permissions_role_permission UNIQUE (role_id, permission_id)
      );
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS user_roles (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        school_id uuid NULL REFERENCES schools(id) ON DELETE SET NULL,
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        role_id uuid NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT uq_user_roles_user_role UNIQUE (user_id, role_id)
      );
    `);
    await queryRunner.query('CREATE INDEX IF NOT EXISTS idx_user_roles_school_id ON user_roles (school_id)');

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS audit_logs (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        school_id uuid NULL REFERENCES schools(id) ON DELETE SET NULL,
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        action text NOT NULL,
        entity_type text NULL,
        entity_id uuid NULL,
        ip text NULL,
        user_agent text NULL,
        metadata jsonb NULL,
        created_at timestamptz NOT NULL DEFAULT now()
      );
    `);
    await queryRunner.query('CREATE INDEX IF NOT EXISTS idx_audit_logs_school_id ON audit_logs (school_id)');
    await queryRunner.query('CREATE INDEX IF NOT EXISTS idx_audit_logs_user_id ON audit_logs (user_id)');
    await queryRunner.query('CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON audit_logs (action)');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE IF EXISTS audit_logs');
    await queryRunner.query('DROP TABLE IF EXISTS user_roles');
    await queryRunner.query('DROP TABLE IF EXISTS role_permissions');
    await queryRunner.query('DROP TABLE IF EXISTS permissions');
    await queryRunner.query('DROP TABLE IF EXISTS roles');
    await queryRunner.query('DROP TABLE IF EXISTS users');
    await queryRunner.query('DROP TABLE IF EXISTS payments');
    await queryRunner.query('DROP TABLE IF EXISTS invoices');
    await queryRunner.query('DROP TABLE IF EXISTS subscriptions');
    await queryRunner.query('DROP TABLE IF EXISTS plan_modules');
    await queryRunner.query('DROP TABLE IF EXISTS plans');
    await queryRunner.query('DROP TABLE IF EXISTS modules');
    await queryRunner.query('DROP TABLE IF EXISTS schools');
  }
}
