import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';

import { STATUS_SERVICO_LABEL, Servico, StatusServico } from '../../../core/models/servico.model';
import { ServicoStateService } from '../../../core/services/servico-state.service';
import { ServicoFormComponent, SalvarServicoEvento } from '../servico-form/servico-form.component';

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
    TableModule,
    TagModule,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule,
    TooltipModule,
    ServicoFormComponent,
  ],
  providers: [ConfirmationService, MessageService],
  template: `
    <section class="flex flex-col gap-4">
      <header class="flex items-center justify-between">
        <h1 class="text-2xl font-semibold">Serviços monitorados</h1>
        <p-button label="Incluir serviço" icon="pi pi-plus" (onClick)="abrirInclusao()"></p-button>
      </header>

      <p-table
        [value]="(state.servicos$ | async) ?? []"
        [loading]="(state.carregando$ | async) ?? false"
        [paginator]="true"
        [rows]="10"
        styleClass="p-datatable-sm"
        dataKey="id"
      >
        <ng-template pTemplate="header">
          <tr>
            <th>Sigla</th>
            <th>Nome</th>
            <th>URL do healthcheck</th>
            <th>Pais</th>
            <th>Status</th>
            <th style="width: 14rem">Ações</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-servico>
          <tr>
            <td>{{ servico.sigla }}</td>
            <td>{{ servico.nome }}</td>
            <td class="break-all">{{ servico.urlHealthcheck }}</td>
            <td>{{ nomesPais(servico) }}</td>
            <td>
              <p-tag [value]="rotuloStatus(servico.status)" [severity]="corStatus(servico.status)"></p-tag>
            </td>
            <td>
              <div class="flex gap-1">
                <p-button
                  icon="pi pi-pencil"
                  severity="secondary"
                  [text]="true"
                  pTooltip="Editar"
                  [disabled]="servico.status !== 'A'"
                  (onClick)="abrirEdicao(servico)"
                ></p-button>
                @if (servico.status === 'A') {
                  <p-button
                    icon="pi pi-pause"
                    severity="warn"
                    [text]="true"
                    pTooltip="Inativar"
                    (onClick)="inativar(servico)"
                  ></p-button>
                }
                @if (servico.status === 'I') {
                  <p-button
                    icon="pi pi-play"
                    severity="success"
                    [text]="true"
                    pTooltip="Reativar"
                    (onClick)="reativar(servico)"
                  ></p-button>
                  <p-button
                    icon="pi pi-trash"
                    severity="danger"
                    [text]="true"
                    pTooltip="Remover"
                    (onClick)="remover(servico)"
                  ></p-button>
                }
              </div>
            </td>
          </tr>
        </ng-template>
        <ng-template pTemplate="emptymessage">
          <tr>
            <td colspan="6" class="text-center p-4">Nenhum serviço monitorado.</td>
          </tr>
        </ng-template>
      </p-table>

      <app-servico-form
        [(visible)]="formVisivel"
        [servico]="servicoEmEdicao"
        [disponiveis]="(state.disponiveis$ | async) ?? []"
        [servicosAtivos]="state.servicosAtivos"
        (salvar)="onSalvar($event)"
      ></app-servico-form>

      <p-confirmDialog></p-confirmDialog>
      <p-toast></p-toast>
    </section>
  `,
})
export class ServicoListComponent implements OnInit {
  readonly state = inject(ServicoStateService);
  private readonly confirm = inject(ConfirmationService);
  private readonly toast = inject(MessageService);

  formVisivel = false;
  servicoEmEdicao: Servico | null = null;

  async ngOnInit(): Promise<void> {
    await Promise.all([this.state.carregarServicos(), this.state.carregarDisponiveis()]);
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
