import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

import {
  EditarServicoRequest,
  IncluirServicoRequest,
  ReativarServicoRequest,
  Servico,
  SistemaDisponivel,
} from '../models/servico.model';
import { ServicoService } from './servico.service';

/**
 * Estado reativo da feature de Serviços Monitorados (padrão BehaviorSubject, conforme
 * premissa do plano — migração para NgRx apenas em refactoring planejado).
 * Concentra a lista de serviços, os sistemas disponíveis para inclusão e o estado de carregamento.
 */
@Injectable({ providedIn: 'root' })
export class ServicoStateService {
  private readonly service = inject(ServicoService);

  private readonly _servicos = new BehaviorSubject<Servico[]>([]);
  private readonly _disponiveis = new BehaviorSubject<SistemaDisponivel[]>([]);
  private readonly _carregando = new BehaviorSubject<boolean>(false);

  readonly servicos$: Observable<Servico[]> = this._servicos.asObservable();
  readonly disponiveis$: Observable<SistemaDisponivel[]> = this._disponiveis.asObservable();
  readonly carregando$: Observable<boolean> = this._carregando.asObservable();

  /** Serviços Ativos, candidatos a serem pai na hierarquia. */
  get servicosAtivos(): Servico[] {
    return this._servicos.value.filter((s) => s.status === 'A');
  }

  async carregarServicos(): Promise<void> {
    this._carregando.next(true);
    try {
      const servicos = (await this.service.listar()) ?? [];
      this._servicos.next(servicos);
    } finally {
      this._carregando.next(false);
    }
  }

  async carregarDisponiveis(): Promise<void> {
    const disponiveis = (await this.service.listarDisponiveis()) ?? [];
    this._disponiveis.next(disponiveis);
  }

  async incluir(payload: IncluirServicoRequest): Promise<void> {
    await this.service.incluir(payload);
    await this.carregarServicos();
  }

  async editar(id: number, payload: EditarServicoRequest): Promise<void> {
    await this.service.editar(id, payload);
    await this.carregarServicos();
  }

  async inativar(id: number): Promise<void> {
    await this.service.inativar(id);
    await this.carregarServicos();
  }

  async reativar(id: number, payload: ReativarServicoRequest): Promise<void> {
    await this.service.reativar(id, payload);
    await this.carregarServicos();
  }

  async remover(id: number): Promise<void> {
    await this.service.remover(id);
    await this.carregarServicos();
  }
}
