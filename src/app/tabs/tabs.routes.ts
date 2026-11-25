import type { Routes } from '@angular/router';

import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'inicio',
        loadComponent: () => import('../features/inicio/inicio/inicio.page').then((m) => m.InicioPage),
      },
      {
        path: 'avisos',
        loadComponent: () => import('../features/avisos/avisos/avisos.page').then((m) => m.AvisosPage),
      },
      {
        path: 'cuotas',
        loadComponent: () => import('../features/cuotas/cuotas/cuotas.page').then((m) => m.CuotasPage),
      },
      {
        path: 'perfil',
        loadComponent: () => import('../features/perfil/perfil/perfil.page').then((m) => m.PerfilPage),
      },
      { path: '', redirectTo: '/tabs/inicio', pathMatch: 'full' },
    ],
  },
  { path: '', redirectTo: '/tabs/inicio', pathMatch: 'full' },
];

