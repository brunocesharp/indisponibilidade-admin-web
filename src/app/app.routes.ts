import { Routes } from '@angular/router';

/**
 * Rotas do Portal Administrativo.
 * Todas as features exigem autenticação SSO; as administrativas exigem
 * também o perfil PRT_SRV_ADMINISTRADORES (TceAuthorizationPrivateGuard).
 * Features lazy (ex.: /servicos na Entrega 1) serão adicionadas aqui.
 */
export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login.component').then((c) => c.LoginComponent),
  },
 
  {
    path: 'acesso-negado',
    loadComponent: () =>
      import('./acesso-negado/acesso-negado.component').then((c) => c.AcessoNegadoComponent),
  },
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: '**', redirectTo: 'home' },
];
