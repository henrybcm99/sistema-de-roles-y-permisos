'use client';

import { useRoleStore } from '@/lib/store';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Shield } from 'lucide-react';

export function RoleSelector() {
  const { currentRole, availableRoles, setRole } = useRoleStore();

  return (
    <div className="w-full max-w-md">
      <label
        htmlFor="role-selector"
        className="block text-sm font-medium mb-2 flex items-center gap-2"
      >
        <Shield className="w-4 h-4" />
        Seleccionar Rol
      </label>
      <Select value={currentRole} onValueChange={setRole}>
        <SelectTrigger id="role-selector" className="w-full">
          <SelectValue placeholder="Selecciona un rol" />
        </SelectTrigger>
        <SelectContent>
          {availableRoles.map((role) => (
            <SelectItem key={role.id} value={role.id}>
              <div className="flex flex-col">
                <span className="font-medium">{role.name}</span>
                <span className="text-xs text-muted-foreground">
                  {role.description}
                </span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
