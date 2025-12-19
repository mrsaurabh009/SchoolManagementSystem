export interface JwtPayload {
  sub: string;
  school_id?: string | null;
  roles?: string[];
  permissions?: string[];
  is_super_admin?: boolean;
}

export interface AuthenticatedUser {
  userId: string;
  schoolId: string | null;
  roles: string[];
  permissions: string[];
  isSuperAdmin: boolean;
  raw: JwtPayload;
}
