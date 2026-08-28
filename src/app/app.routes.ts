import { Routes } from '@angular/router';
import { TceAuthenticationPrivateGuard, TceAuthorizationPrivateGuard } from '@tce/tce-proxy';

import { ADMIN_GUARDS, ADMIN_ROUTE_DATA } from './core/guards/admin.guard';

/**
 * Rotas do Portal Administrativo.
 * Todas as features exigem autenticação SSO; as administrativas exigem
 * também o perfil PRT_SRV_ADMINISTRADORES (TceAuthorizationGuard).
 * Features lazy (ex.: /servicos na Entrega 1) serão adicionadas aqui.
 */
export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/login/login.component').then((c) => c.LoginComponent),
  },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home.component').then((c) => c.HomeComponent),
    canActivate: [TceAuthenticationPrivateGuard, TceAuthorizationPrivateGuard],
    canActivateChild: [TceAuthenticationPrivateGuard, TceAuthorizationPrivateGuard],
    data: {
      requiredRoles: ['PRT_SRV_ADMINISTRADORES'],
    },
  },
  {
    path: 'servicos',
    loadChildren: () => import('./features/servicos/servicos.routes').then((r) => r.servicosRoutes),
    canActivate: [TceAuthenticationPrivateGuard, TceAuthorizationPrivateGuard],
    canActivateChild: [TceAuthenticationPrivateGuard, TceAuthorizationPrivateGuard],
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
  {
    path: 'acesso-negado',
    loadComponent: () =>
      import('./features/acesso-negado/acesso-negado.component').then((c) => c.AcessoNegadoComponent),
  },
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: '**', redirectTo: 'home' },
];
