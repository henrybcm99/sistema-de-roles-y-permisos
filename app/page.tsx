'use client';

import { RoleSelector } from '@/components/RoleSelector';
import { PermissionsList } from '@/components/PermissionsList';
import { ActionButtons } from '@/components/ActionButtons';
import { Toaster } from 'sonner';
import { Shield } from 'lucide-react';

export default function Home() {
  return (
    <>
      <Toaster position="top-right" richColors />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              {/* <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div> */}
              <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
                Sistema de Roles y Permisos
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Gestión de accesos y permisos basada en roles
              </p>
            </div>

            <div className="space-y-8">
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-8 border border-slate-200 dark:border-slate-800">
                <RoleSelector />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <PermissionsList />
                </div>

                <div className="space-y-6">
                  <ActionButtons />

                  <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
                    <h3 className="font-semibold mb-2 flex items-center gap-2 text-blue-900 dark:text-blue-100">
                      <Shield className="w-4 h-4" />
                      Información del Sistema
                    </h3>
                    <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
                      <li>
                        • <strong>Admin:</strong> Acceso completo (CRUD)
                      </li>
                      <li>
                        • <strong>Editor:</strong> Crear, leer y actualizar
                      </li>
                      <li>
                        • <strong>Usuario:</strong> Solo lectura
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
{/* 
            <div className="mt-12 text-center">
              <p className="text-sm text-muted-foreground">
                Sistema construido con Next.js, Zustand y Tailwind CSS
              </p>
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
}
