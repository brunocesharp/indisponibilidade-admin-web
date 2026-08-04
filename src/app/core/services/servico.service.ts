import { Injectable, inject } from '@angular/core';
import { TceHttpService } from '@tce/tce-http';

import { environment } from '../../../environments/environment';
import {
  EditarServicoRequest,
  IncluirServicoRequest,
  ReativarServicoRequest,
  Servico,
  SistemaDisponivel,
} from '../models/servico.model';

/**
 * Cliente HTTP da feature de Serviços Monitorados (F1).
 * Encapsula as chamadas à API administrativa via TceHttpService (loading e erros
 * padronizados pela biblioteca corporativa).
 */
@Injectable({ providedIn: 'root' })
export class ServicoService {
  private readonly http = inject(TceHttpService);
  private readonly baseUrl = `${environment.apiUrl}/servicos`;

  /** Lista os serviços monitorados (não removidos). */
  listar(): Promise<Servico[] | null> {
    return this.http.get$<Servico[]>(this.baseUrl);
  }

  /** Lista os sistemas do inventário do Portal disponíveis para inclusão. */
  listarDisponiveis(): Promise<SistemaDisponivel[] | null> {
    return this.http.get$<SistemaDisponivel[]>(`${this.baseUrl}/disponiveis`);
  }

  /** Inclui um novo serviço no monitoramento. */
  incluir(payload: IncluirServicoRequest): Promise<Servico> {
    return this.http.post$<Servico>(this.baseUrl, payload);
  }

  /** Edita a URL de healthcheck e os vínculos de um serviço. */
  editar(id: number, payload: EditarServicoRequest): Promise<Servico> {
    return this.http.put$<Servico>(`${this.baseUrl}/${id}`, payload);
  }

  /** Inativa um serviço, interrompendo o monitoramento. */
  inativar(id: number): Promise<void> {
    return this.http.post$<void>(`${this.baseUrl}/${id}/inativar`, {});
  }

  /** Reativa um serviço, com decisão de restaurar ou não a hierarquia anterior. */
  reativar(id: number, payload: ReativarServicoRequest): Promise<void> {
    return this.http.post$<void>(`${this.baseUrl}/${id}/reativar`, payload);
  }

  /** Remove um serviço do monitoramento (soft delete). */
  remover(id: number): Promise<void> {
    return this.http.delete$<void>(`${this.baseUrl}/${id}`);
  }
}
