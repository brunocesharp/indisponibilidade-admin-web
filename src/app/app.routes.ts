import { Routes } from '@angular/router';
import { TceAuthenticationGuard, TceAuthorizationGuard } from '@tce/tce-proxy';

/**
 * Rotas do Portal Administrativo.
 * Todas as features exigem autenticação SSO; as administrativas exigem
 * também o perfil PRT_SRV_ADMINISTRADORES (TceAuthorizationGuard).
 * Features lazy (ex.: /servicos na Entrega 1) serão adicionadas aqui.
 */
export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./features/home/home.component').then((c) => c.HomeComponent),
    canActivate: [TceAuthenticationGuard, TceAuthorizationGuard],
    data: {
      requiredRoles: ['PRT_SRV_ADMINISTRADORES'],
    },
  },
  {
    path: 'acesso-negado',
    loadComponent: () =>
      import('./features/acesso-negado/acesso-negado.component').then((c) => c.AcessoNegadoComponent),
  },
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: '**', redirectTo: 'home' },
];
