'use client';

import { useRoleStore } from '@/lib/store';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, XCircle } from 'lucide-react';
import { Permission } from '@/lib/types';

const allPermissions: { key: Permission; label: string; description: string }[] =
  [
    {
      key: 'create',
      label: 'Crear',
      description: 'Crear nuevo contenido',
    },
    {
      key: 'read',
      label: 'Leer',
      description: 'Ver contenido existente',
    },
    {
      key: 'update',
      label: 'Actualizar',
      description: 'Modificar contenido existente',
    },
    {
      key: 'delete',
      label: 'Eliminar',
      description: 'Borrar contenido',
    },
  ];

export function PermissionsList() {
  const { permissions, currentRole, availableRoles } = useRoleStore();
  const currentRoleData = availableRoles.find((r) => r.id === currentRole);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Permisos del Rol</span>
          <Badge variant="outline" className="ml-2 text-sm">
            {currentRoleData?.name}
          </Badge>
        </CardTitle>
        {currentRoleData && (
          <p className="text-sm text-muted-foreground">
            {currentRoleData.description}
          </p>
        )}
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          {allPermissions.map((perm) => {
            const hasPermission = permissions.includes(perm.key);
            return (
              <div
                key={perm.key}
                className={`flex items-center justify-between p-4 rounded-lg border transition-colors ${
                  hasPermission
                    ? 'border-green-200 bg-green-50 dark:bg-green-950 dark:border-green-800'
                    : 'border-gray-200 bg-gray-50 dark:bg-gray-900 dark:border-gray-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  {hasPermission ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                  ) : (
                    <XCircle className="w-5 h-5 text-gray-400" />
                  )}
                  <div>
                    <p className="font-medium">{perm.label}</p>
                    <p className="text-xs text-muted-foreground">
                      {perm.description}
                    </p>
                  </div>
                </div>
                <Badge
                  variant={hasPermission ? 'default' : 'secondary'}
                  className="ml-2"
                >
                  {hasPermission ? 'Permitido' : 'Denegado'}
                </Badge>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
