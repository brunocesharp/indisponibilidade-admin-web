import { Routes } from '@angular/router';

/**
 * Rotas da feature de Consulta de Relatórios do Administrador (F7), carregadas de forma lazy a
 * partir do roteamento raiz (/relatorios). O perfil Administrador já é exigido no nó pai
 * (app.routes.ts) via ADMIN_GUARDS + ADMIN_ROUTE_DATA.
 */
export const relatoriosRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./consulta-admin/consulta-admin.component').then((c) => c.ConsultaAdminComponent),
  },
];
