import { TceModelBaseRequest } from '@tce/tce-utils';

export class CriarDadosRequest extends TceModelBaseRequest<CriarDadosRequest> {
  nome!: string;
  descricao!: string;
  constructor(dados?: Partial<CriarDadosRequest>) {
    super();
    this.Inicializar(dados);
  }
}
