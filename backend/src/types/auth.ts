export type UserRole = 'customer' | 'super_admin' | 'admin' | 'manager';

export interface JwtUser {
  id: string;
  email: string;
  role: UserRole;
}
