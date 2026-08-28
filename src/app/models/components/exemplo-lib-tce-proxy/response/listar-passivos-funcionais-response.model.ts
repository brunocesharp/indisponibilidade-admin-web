export interface PassivoFuncionalItem {
  id: number;
  tribunalSigla: string;
  tipoParcela: string;
  competenciaInicio: string;
  competenciaFim: string;
  vlrReconhecido: number;
  vlrSaldoDevido: number;
  status: string;
}

export class ListarPassivosFuncionaisResponse {
  itens!: PassivoFuncionalItem[];
}
