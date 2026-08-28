import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { RelatorioAdminViewComponent } from '../relatorio-admin-view/relatorio-admin-view.component';
import { RelatorioAdminConsulta } from '../../../../core/models/relatorio-admin.model';
import { RelatorioAdminService } from '../../../../core/services/relatorio-admin.service';

/**
 * Componente inteligente (Smart) da consulta de relatórios do administrador (F7). Consulta por data
 * (d-1/histórico) com hierarquia, gera o parcial do dia atual e dispara os downloads de PDF/Parcial.
 * O acesso é restrito ao perfil Administrador pelo guard da rota.
 */
@Component({
  selector: 'app-consulta-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, RelatorioAdminViewComponent],
  templateUrl: './consulta-admin.component.html',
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
