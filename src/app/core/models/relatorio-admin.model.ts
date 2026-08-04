/** Modelos da consulta de relatórios do administrador (F7). */

export type ResultadoConsultaAdmin = 'Disponivel' | 'SemIndisponibilidade';

export interface PeriodoAdmin {
  inicio: string;
  fim: string | null;
  duracaoMinutos: number | null;
}

export interface RelatorioAdminSistema {
  sigla: string;
  nome: string;
  totalMinutos: number;
  periodos: PeriodoAdmin[];
  /** Siglas dos serviços pai (relação hierárquica). */
  pais: string[];
}

export interface RelatorioAdmin {
  dataReferencia: string;
  parcial: boolean;
  sistemas: RelatorioAdminSistema[];
}

export interface RelatorioAdminConsulta {
  resultado: ResultadoConsultaAdmin;
  relatorio: RelatorioAdmin | null;
}
