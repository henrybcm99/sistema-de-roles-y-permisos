'use client';

import { useRoleStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FilePlus, Eye, Edit, Trash2 } from 'lucide-react';
import { Permission } from '@/lib/types';
import { toast } from 'sonner';

interface ActionButtonConfig {
  permission: Permission;
  label: string;
  icon: React.ReactNode;
  variant: 'default' | 'outline' | 'destructive';
}

const actions: ActionButtonConfig[] = [
  {
    permission: 'create',
    label: 'Crear Documento',
    icon: <FilePlus className="w-4 h-4 mr-2" />,
    variant: 'default',
  },
  {
    permission: 'read',
    label: 'Ver Documentos',
    icon: <Eye className="w-4 h-4 mr-2" />,
    variant: 'outline',
  },
  {
    permission: 'update',
    label: 'Editar Documento',
    icon: <Edit className="w-4 h-4 mr-2" />,
    variant: 'outline',
  },
  {
    permission: 'delete',
    label: 'Eliminar Documento',
    icon: <Trash2 className="w-4 h-4 mr-2" />,
    variant: 'destructive',
  },
];

export function ActionButtons() {
  const { hasPermission } = useRoleStore();

  const handleAction = (action: string, allowed: boolean) => {
    if (allowed) {
      toast.success(`Acción permitida: ${action}`);
    } else {
      toast.error(`Acción denegada: No tienes permiso para ${action.toLowerCase()}`);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Acciones Disponibles</CardTitle>
        <p className="text-sm text-muted-foreground">
          Prueba las acciones según los permisos del rol seleccionado
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {actions.map((action) => {
            const allowed = hasPermission(action.permission);
            return (
              <Button
                key={action.permission}
                variant={action.variant}
                disabled={!allowed}
                onClick={() => handleAction(action.label, allowed)}
                className="w-full justify-start"
              >
                {action.icon}
                {action.label}
              </Button>
            );
          })}
        </div>
        <div className="mt-4 p-3 bg-muted rounded-lg">
          <p className="text-xs text-muted-foreground">
            💡 Los botones deshabilitados indican acciones que no están permitidas con el rol actual.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
