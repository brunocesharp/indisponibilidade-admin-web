import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject, Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';

import { ServicoFormComponent, SalvarServicoEvento } from '../servico-form/servico-form.component';
import { ServicoStateService } from '../../../../core/services/servico-state.service';
import { Servico, StatusServico, STATUS_SERVICO_LABEL } from '../../../../core/models/servico.model';

/** Opção de filtro por status: inclui "TODOS" além dos status de ciclo de vida do serviço. */
type FiltroStatus = StatusServico | 'TODOS';

/**
 * Componente inteligente (Smart) da tela de Gerenciamento de Serviços Monitorados (F1).
 * Orquestra o estado (ServicoStateService), a tabela de serviços e o formulário de inclusão/edição,
 * além das ações de ciclo de vida (inativar, reativar com/sem hierarquia, remover).
 */
@Component({
  selector: 'app-servico-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    TagModule,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule,
    TooltipModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    SelectModule,
    ServicoFormComponent,
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './servico-list.component.html',
})
export class ServicoListComponent implements OnInit {
  readonly state = inject(ServicoStateService);
  private readonly confirm = inject(ConfirmationService);
  private readonly toast = inject(MessageService);

  formVisivel = false;
  servicoEmEdicao: Servico | null = null;

  /** Opções do filtro de status, na mesma ordem exibida no protótipo (Todos, Ativo, Inativo, Removido). */
  readonly opcoesStatus: { label: string; value: FiltroStatus }[] = [
    { label: 'Todos', value: 'TODOS' },
    { label: 'Ativo', value: 'A' },
    { label: 'Inativo', value: 'I' },
    { label: 'Removido', value: 'R' },
  ];

  readonly filtroTexto$ = new BehaviorSubject<string>('');
  readonly filtroStatus$ = new BehaviorSubject<FiltroStatus>('TODOS');

  /** Serviços exibidos na tabela, após aplicar os filtros de busca (nome/sigla) e status. */
  readonly servicosFiltrados$: Observable<Servico[]> = combineLatest([
    this.state.servicos$,
    this.filtroTexto$,
    this.filtroStatus$,
  ]).pipe(map(([servicos, texto, status]) => this.filtrar(servicos, texto, status)));

  async ngOnInit(): Promise<void> {
    await Promise.all([this.state.carregarServicos(), this.state.carregarDisponiveis()]);
  }

  onFiltroTextoChange(texto: string): void {
    this.filtroTexto$.next(texto);
  }

  onFiltroStatusChange(status: FiltroStatus): void {
    this.filtroStatus$.next(status);
  }

  private filtrar(servicos: Servico[], texto: string, status: FiltroStatus): Servico[] {
    const termo = texto.trim().toLowerCase();
    return servicos.filter((servico) => {
      const combinaTexto =
        !termo ||
        servico.nome.toLowerCase().includes(termo) ||
        servico.sigla.toLowerCase().includes(termo);
      const combinaStatus = status === 'TODOS' || servico.status === status;
      return combinaTexto && combinaStatus;
    });
  }

  rotuloStatus(status: StatusServico): string {
    return STATUS_SERVICO_LABEL[status];
  }

  corStatus(status: StatusServico): 'success' | 'warn' | 'danger' {
    return status === 'A' ? 'success' : status === 'I' ? 'warn' : 'danger';
  }

  nomesPais(servico: Servico): string {
    return servico.pais.length ? servico.pais.map((p) => p.sigla).join(', ') : '—';
  }

  async abrirInclusao(): Promise<void> {
    await this.state.carregarDisponiveis();
    this.servicoEmEdicao = null;
    this.formVisivel = true;
  }

  abrirEdicao(servico: Servico): void {
    this.servicoEmEdicao = servico;
    this.formVisivel = true;
  }

  async onSalvar(evento: SalvarServicoEvento): Promise<void> {
    try {
      if (evento.modo === 'incluir' && evento.incluir) {
        await this.state.incluir(evento.incluir);
        this.toast.add({ severity: 'success', summary: 'Serviço incluído com sucesso.' });
      } else if (evento.modo === 'editar' && evento.id && evento.editar) {
        await this.state.editar(evento.id, evento.editar);
        this.toast.add({ severity: 'success', summary: 'Serviço atualizado com sucesso.' });
      }
      this.formVisivel = false;
    } catch {
      // Mensagens de erro do backend (URL inválida etc.) são exibidas pelo interceptor corporativo.
    }
  }

  inativar(servico: Servico): void {
    this.confirm.confirm({
      header: 'Inativar serviço',
      message: `Inativar "${servico.nome}"? O monitoramento será interrompido e os vínculos hierárquicos, removidos.`,
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Inativar',
      rejectLabel: 'Cancelar',
      accept: async () => {
        await this.state.inativar(servico.id);
        this.toast.add({ severity: 'success', summary: 'Serviço inativado.' });
      },
    });
  }

  reativar(servico: Servico): void {
    // Cenários 9 e 10: decisão explícita sobre restaurar ou não a hierarquia anterior.
    this.confirm.confirm({
      header: 'Reativar serviço',
      message: `Reativar "${servico.nome}". Deseja restaurar a hierarquia anterior?`,
      icon: 'pi pi-question-circle',
      acceptLabel: 'Sim, restaurar hierarquia',
      rejectLabel: 'Não restaurar',
      accept: () => this.executarReativacao(servico, true),
      reject: () => this.executarReativacao(servico, false),
    });
  }

  private async executarReativacao(servico: Servico, restaurarHierarquia: boolean): Promise<void> {
    await this.state.reativar(servico.id, { restaurarHierarquia });
    this.toast.add({ severity: 'success', summary: 'Serviço reativado.' });
  }

  remover(servico: Servico): void {
    this.confirm.confirm({
      header: 'Remover serviço',
      message: `Remover "${servico.nome}" do monitoramento? Os vínculos serão eliminados permanentemente; o histórico é mantido.`,
      icon: 'pi pi-trash',
      acceptLabel: 'Remover',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: async () => {
        await this.state.remover(servico.id);
        this.toast.add({ severity: 'success', summary: 'Serviço removido.' });
      },
    });
  }
}
