import { Routes } from '@angular/router';
import { ROTAS } from '../models/constants/rotas.constants';
import { exemploLibTceProxyRoutes } from './exemplo-lib-tce-proxy/exemplo-lib-tce-proxy.routes';

export const publicRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./public.component').then((m) => m.PublicComponent),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: ROTAS.EXEMPLO_LIB_TCE_PROXY,
      },
      {
        path: ROTAS.EXEMPLO_LIB_TCE_PROXY,
        loadComponent: () =>
          import('./exemplo-lib-tce-proxy/exemplo-lib-tce-proxy.component').then((m) => m.ExemploLibTceProxyComponent),
        children: exemploLibTceProxyRoutes,
      },
    ],
  },
];
