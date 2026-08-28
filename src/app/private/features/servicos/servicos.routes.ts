import { Routes } from '@angular/router';

/**
 * Rotas da feature de Gerenciamento de Serviços Monitorados (F1), carregadas de forma lazy
 * a partir do roteamento raiz (/servicos). O acesso já é protegido por SSO + perfil
 * Administrador no nó pai (app.routes.ts).
 */
export const servicosRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./servico-list/servico-list.component').then((c) => c.ServicoListComponent),
  },
];
