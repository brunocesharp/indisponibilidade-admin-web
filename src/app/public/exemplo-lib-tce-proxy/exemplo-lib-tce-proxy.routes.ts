import { Routes } from '@angular/router';
import { TceRedirectTo } from '@tce/tce-utils';
import { ROTAS } from '../../models/constants/rotas.constants';

export const exemploLibTceProxyRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: TceRedirectTo(ROTAS.EXEMPLO_LIB_TCE_PROXY, ROTAS.TRANSPARENCIA_PASSIVOS),
  },
  {
    path: ROTAS.TRANSPARENCIA_PASSIVOS,
    data: {
      tceBreadCrumb: {
        nome: 'Transparência e Dados Abertos',
        descricao:
          'Em conformidade com a Lei nº 12.527/2011 e a Resolução ATRICON nº 215/2025, todos os dados estão disponíveis em formatos pesquisáveis e baixáveis.',
        icone: 'pi pi-th-large text-primary',
      },
    },
    loadComponent: () =>
      import('./transparencia-passivos/transparencia-passivos.component').then((m) => m.TransparenciaPassivosComponent),
  },
  {
    path: ROTAS.CONSULTA_PASSIVOS,
    data: {
      tceBreadCrumb: {
        nome: 'Consulta de Passivos Funcionais',
        descricao: 'Pesquise por Tribunal de Contas, tipo de parcela ou número de identificação.',
        icone: 'pi pi-th-large text-primary',
      },
    },
    loadComponent: () =>
      import('./consulta-passivos/consulta-passivos.component').then((m) => m.ConsultaPassivosComponent),
  },
];
