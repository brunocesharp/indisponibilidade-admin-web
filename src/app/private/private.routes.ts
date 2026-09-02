import { Routes } from '@angular/router';
import { ROTAS } from '../models/constants/rotas.constants';

export const privateRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./private.component').then((m) => m.PrivateComponent),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: ROTAS.HOME,
      },
      {
        path: ROTAS.HOME,
        loadComponent: () =>
          import('./features/home/home.component').then((m) => m.HomeComponent),
        data: {
          tceBreadCrumb: {
            nome: 'Home',
            icone: 'pi pi-send text-primary',
            descricao: 'Página inicial do sistema de monitoramento de indisponibilidade',
          },
        },
      },
      {
        path: ROTAS.SERVICOS,
        loadComponent: () =>
          import('./features/servicos/servico-list/servico-list.component').then(
            (m) => m.ServicoListComponent
          ),
        data: {
          tceBreadCrumb: {
            nome: 'Serviços Monitorados',
            icone: 'pi pi-send text-primary',
            descricao: 'Página de gerenciamento dos serviços monitorados pelo sistema',
          },
        },
      },
      {
        path: ROTAS.RELATORIOS,
        loadComponent: () =>
          import('./features/relatorios/consulta-admin/consulta-admin.component').then((m) => m.ConsultaAdminComponent),
        data: {
          tceBreadCrumb: {
            nome: 'Relatórios do Administrador',
            icone: 'pi pi-send text-primary',
            descricao: 'Página de consulta de relatórios do administrador',
          },
        },
      }
    ],
  },
];
