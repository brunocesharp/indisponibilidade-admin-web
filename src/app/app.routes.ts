import { Routes } from '@angular/router';
import {
  TceAuthenticationPrivateGuard,
  TceAuthenticationPublicGuard,
  TceAuthorizationPrivateGuard,
} from '@tce/tce-proxy';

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
    loadComponent: () => import('./login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: '**',
    loadComponent: () => import('@tce/tce-components').then((m) => m.TceNaoEncontradoComponent),
  },
];
