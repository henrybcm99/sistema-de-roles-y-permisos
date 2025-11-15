import { create } from 'zustand';
import { Role, RoleType, Permission, RoleState } from './types';

const mockRoles: Role[] = [
  {
    id: 'admin',
    name: 'Administrador',
    description: 'Acceso completo a todas las funcionalidades',
    permissions: ['create', 'read', 'update', 'delete'],
  },
  {
    id: 'editor',
    name: 'Editor',
    description: 'Puede crear, leer y actualizar contenido',
    permissions: ['create', 'read', 'update'],
  },
  {
    id: 'user',
    name: 'Usuario',
    description: 'Solo puede leer contenido',
    permissions: ['read'],
  },
];

export const useRoleStore = create<RoleState>((set, get) => ({
  currentRole: 'user',
  availableRoles: mockRoles,
  permissions: mockRoles.find((r) => r.id === 'user')?.permissions || [],

  setRole: (role: RoleType) => {
    const selectedRole = mockRoles.find((r) => r.id === role);
    if (selectedRole) {
      set({
        currentRole: role,
        permissions: selectedRole.permissions,
      });
    }
  },

  hasPermission: (permission: Permission) => {
    const { permissions } = get();
    return permissions.includes(permission);
  },

  updatePermissions: (permissions: Permission[]) => {
    set({ permissions });
  },
}));
