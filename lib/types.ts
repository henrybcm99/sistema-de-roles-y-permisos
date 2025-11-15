export type Permission = 'create' | 'read' | 'update' | 'delete';

export type RoleType = 'admin' | 'editor' | 'user';

export interface Role {
  id: RoleType;
  name: string;
  description: string;
  permissions: Permission[];
}

export interface RoleState {
  currentRole: RoleType;
  availableRoles: Role[];
  permissions: Permission[];
  setRole: (role: RoleType) => void;
  hasPermission: (permission: Permission) => boolean;
  updatePermissions: (permissions: Permission[]) => void;
}
