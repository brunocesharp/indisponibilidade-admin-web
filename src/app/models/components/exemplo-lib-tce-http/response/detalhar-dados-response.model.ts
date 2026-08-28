import { TceModelBaseResponse } from '@tce/tce-utils';

export class DetalharDadosResponse extends TceModelBaseResponse<DetalharDadosResponse> {
  guid!: string;
  titulo!: string;
  dataInicio!: Date;
  descricaoCategoria!: string;
}
