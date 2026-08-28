import { Routes } from '@angular/router';
import { TceAuthenticationPrivateGuard, TceAuthorizationPrivateGuard } from '@tce/tce-proxy';
import { ADMIN_GUARDS, ADMIN_ROUTE_DATA } from '../core/guards/admin.guard';

export const privateRoutes: Routes = [
 {
    path: 'home',
    loadComponent: () => import('./features/home/home.component').then((c) => c.HomeComponent),
    canActivate: [TceAuthenticationPrivateGuard, TceAuthorizationPrivateGuard],
    data: {
      requiredRoles: ['PRT_SRV_ADMINISTRADORES'],
    },
  },
  {
    path: 'servicos',
    loadChildren: () => import('./features/servicos/servicos.routes').then((r) => r.servicosRoutes),
    canActivate: [TceAuthenticationPrivateGuard, TceAuthorizationPrivateGuard],
    data: {
      requiredRoles: ['PRT_SRV_ADMINISTRADORES'],
    },
  },
  {
    path: 'relatorios',
    loadChildren: () => import('./features/relatorios/relatorios.routes').then((r) => r.relatoriosRoutes),
    canActivate: ADMIN_GUARDS,
    data: ADMIN_ROUTE_DATA,
  },
];
