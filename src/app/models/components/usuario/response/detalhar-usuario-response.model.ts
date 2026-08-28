import { TceOrgaoAutenticacao } from '@tce/tce-proxy';
import { ArquivoResponse } from '../../arquivo/response/arquivo-response.model';

export class DetalharUsuarioResponse {
  nome?: string;
  perfis?: string;
  foto!: ArquivoResponse;
  orgao?: TceOrgaoAutenticacao | null;
}
