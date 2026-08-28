import { TceModelBaseRequest } from '@tce/tce-utils';

export class AtualizarDadosRequest extends TceModelBaseRequest<AtualizarDadosRequest> {
  nome!: string;
  descricao!: string;
  constructor(dados?: Partial<AtualizarDadosRequest>) {
    super();
    this.Inicializar(dados);
  }
}
