import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { RelatorioAdminConsulta } from '../../../core/models/relatorio-admin.model';
import { RelatorioAdminService } from '../../../core/services/relatorio-admin.service';
import { RelatorioAdminViewComponent } from '../relatorio-admin-view/relatorio-admin-view.component';

/**
 * Componente inteligente (Smart) da consulta de relatórios do administrador (F7). Consulta por data
 * (d-1/histórico) com hierarquia, gera o parcial do dia atual e dispara os downloads de PDF/Parcial.
 * O acesso é restrito ao perfil Administrador pelo guard da rota.
 */
@Component({
  selector: 'app-consulta-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, RelatorioAdminViewComponent],
  template: `
    <section class="flex flex-col gap-5">
      <header>
        <h1 class="text-2xl font-semibold">Relatórios de indisponibilidade</h1>
        <p class="text-sm text-neutral-500">
          Consulte por data (a partir de d-1) ou gere o relatório parcial do dia atual.
        </p>
      </header>

      <div class="rounded-lg border border-neutral-200 bg-white p-5 flex flex-wrap items-end gap-3">
        <div class="flex flex-col gap-1">
          <label for="data" class="text-sm font-medium">Data do relatório</label>
          <input id="data" type="date" [(ngModel)]="data" [max]="maxData" class="border border-neutral-300 rounded-md px-3 py-2" />
        </div>
        <button
          type="button"
          class="px-4 py-2 rounded-md bg-red-700 text-white text-sm font-medium hover:bg-red-800 disabled:opacity-50"
          [disabled]="!data || carregando"
          (click)="consultar()"
        >
          {{ carregando ? 'Consultando…' : 'Consultar' }}
        </button>
        <button
          type="button"
          class="px-4 py-2 rounded-md bg-neutral-100 hover:bg-neutral-200 text-sm font-medium disabled:opacity-50"
          [disabled]="carregando"
          (click)="gerarParcial()"
        >
          Gerar Parcial
        </button>
      </div>

      @if (consulta) {
        @if (consulta.resultado === 'Disponivel' && consulta.relatorio) {
          <app-relatorio-admin-view [relatorio]="consulta.relatorio" (baixar)="baixar()"></app-relatorio-admin-view>
        } @else {
          <p class="rounded-md bg-green-50 text-green-800 px-4 py-3">
            Não houve indisponibilidades registradas na data consultada.
          </p>
        }
      }
    </section>
  `,
})
export class ConsultaAdminComponent {
  private readonly service = inject(RelatorioAdminService);

  readonly maxData = this.formatar(new Date(Date.now() - 86_400_000));

  data = '';
  carregando = false;
  consulta: RelatorioAdminConsulta | null = null;

  async consultar(): Promise<void> {
    if (!this.data) return;
    await this.executar(() => this.service.consultarPorData(this.data));
  }

  async gerarParcial(): Promise<void> {
    await this.executar(() => this.service.consultarParcial());
  }

  /** Aciona o download apropriado conforme o relatório exibido (parcial vs. concluído). */
  async baixar(): Promise<void> {
    if (!this.consulta?.relatorio) return;
    if (this.consulta.relatorio.parcial) {
      await this.service.baixarParcial();
    } else {
      await this.service.baixarPdf(this.data);
    }
  }

  private async executar(acao: () => Promise<RelatorioAdminConsulta | null>): Promise<void> {
    this.carregando = true;
    this.consulta = null;
    try {
      this.consulta = await acao();
    } finally {
      this.carregando = false;
    }
  }

  private formatar(d: Date): string {
    return d.toISOString().slice(0, 10);
  }
}
