import { Routes } from '@angular/router';
import { TceAuthenticationPrivateGuard, TceAuthorizationPrivateGuard } from '@tce/tce-proxy';

/**
 * Rotas do Portal Administrativo.
 * Todas as features exigem autenticação SSO; as administrativas exigem
 * também o perfil PRT_SRV_ADMINISTRADORES (TceAuthorizationPrivateGuard).
 * Features lazy (ex.: /servicos na Entrega 1) serão adicionadas aqui.
 */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'private',
  },
  {
    path: 'private',
    loadChildren: () => import('./private/private.routes').then((m) => m.privateRoutes),
    canActivate: [TceAuthenticationPrivateGuard, TceAuthorizationPrivateGuard],
    canActivateChild: [TceAuthenticationPrivateGuard, TceAuthorizationPrivateGuard],
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.component').then((c) => c.LoginComponent),
  },
  {
    path: 'acesso-negado',
    loadComponent: () =>
      import('./acesso-negado/acesso-negado.component').then((c) => c.AcessoNegadoComponent),
  }
];
