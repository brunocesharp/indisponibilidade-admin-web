import { TceModelBaseRequest } from '@tce/tce-utils';
export class FiltrarDadosRequest extends TceModelBaseRequest<FiltrarDadosRequest> {
  titulo!: string;
  nome!: string;
  descricao!: string;
  dataInicioMin!: Date;
  dataInicioMax!: Date;
  idsSituacao!: number[];
  idEstado!: number;
  constructor(dados?: Partial<FiltrarDadosRequest>) {
    super();
    this.Inicializar(dados);
  }
}
