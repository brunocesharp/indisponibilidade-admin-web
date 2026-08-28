import { Routes } from '@angular/router';
import { TceAuthenticationPrivateGuard, TceAuthorizationPrivateGuard } from '@tce/tce-proxy';
import { PrivateComponent } from './private.component';

export const privateRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./private.component').then((m) => m.PrivateComponent),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: "home",
      },
      {
          path: 'home',
          loadComponent: () => import('./features/home/home.component').then((c) => c.HomeComponent),
      },
      {
        path: 'servicos',
        loadChildren: () => import('./features/servicos/servicos.routes').then((r) => r.servicosRoutes),
      },
      {
        path: 'relatorios',
        loadChildren: () => import('./features/relatorios/relatorios.routes').then((r) => r.relatoriosRoutes),
      }
    ]
  }
 
];
