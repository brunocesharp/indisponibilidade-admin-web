/**
 * Modelos da feature de Gerenciamento de Serviços Monitorados (F1).
 * Espelham os DTOs da API (indisponibilidade-admin-api).
 */

/** Código de status do ciclo de vida do serviço: A=Ativo, I=Inativo, R=Removido. */
export type StatusServico = 'A' | 'I' | 'R';

/** Referência enxuta a um serviço, usada como pai em vínculos hierárquicos. */
export interface ServicoVinculo {
  idServico: number;
  sigla: string;
  nome: string;
}

/** Serviço monitorado com seus vínculos hierárquicos vigentes (pais). */
export interface Servico {
  id: number;
  codSistema: string;
  sigla: string;
  nome: string;
  urlHealthcheck: string;
  status: StatusServico;
  dataInclusao: string;
  pais: ServicoVinculo[];
}

/** Sistema do inventário do Portal disponível para inclusão (ainda não monitorado). */
export interface SistemaDisponivel {
  codSistema: string;
  sigla: string;
  nome: string;
}

/** Payload de inclusão de serviço (POST /api/servicos). */
export interface IncluirServicoRequest {
  codSistema: string;
  sigla: string;
  nome: string;
  urlHealthcheck: string;
  idsPais: number[];
}

/** Payload de edição de serviço (PUT /api/servicos/{id}). */
export interface EditarServicoRequest {
  urlHealthcheck: string;
  idsPais: number[];
}

/** Payload de reativação (POST /api/servicos/{id}/reativar). */
export interface ReativarServicoRequest {
  restaurarHierarquia: boolean;
}

/** Rótulos legíveis por status, para exibição na tela. */
export const STATUS_SERVICO_LABEL: Record<StatusServico, string> = {
  A: 'Ativo',
  I: 'Inativo',
  R: 'Removido',
};
