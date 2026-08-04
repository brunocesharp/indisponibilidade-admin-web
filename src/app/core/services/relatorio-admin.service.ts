import { Injectable, inject } from '@angular/core';
import { TceHttpService } from '@tce/tce-http';

import { environment } from '../../../environments/environment';
import { RelatorioAdminConsulta } from '../models/relatorio-admin.model';

/**
 * Cliente HTTP da consulta de relatórios do administrador (F7). Downloads de PDF usam HttpClient
 * (blob) para carregar o token SSO via interceptor — links diretos não enviariam o Authorization.
 */
@Injectable({ providedIn: 'root' })
export class RelatorioAdminService {
  private readonly http = inject(TceHttpService);
  private readonly baseUrl = `${environment.apiUrl}/relatorios`;

  /** Consulta o relatório do administrador de uma data (yyyy-MM-dd). */
  consultarPorData(data: string): Promise<RelatorioAdminConsulta | null> {
    return this.http.get$<RelatorioAdminConsulta>(`${this.baseUrl}/admin`, { filter: { data } });
  }

  /** Gera para exibição o relatório parcial do dia atual. */
  consultarParcial(): Promise<RelatorioAdminConsulta | null> {
    return this.http.get$<RelatorioAdminConsulta>(`${this.baseUrl}/admin/parcial`);
  }

  /** Baixa o PDF do relatório d-1 concluído. */
  async baixarPdf(data: string): Promise<void> {
    const blob = await this.http.get$<Blob>(`${this.baseUrl}/admin/pdf`, {
      filter: { data },
      responseType: 'blob',
    });
    if (blob) this.salvar(blob, `relatorio-admin-${data}.pdf`);
  }

  /** Gera e baixa o PDF do relatório parcial do dia atual. */
  async baixarParcial(): Promise<void> {
    const blob = await this.http.post$<Blob>(`${this.baseUrl}/parcial`, {}, { responseType: 'blob' });
    if (blob) this.salvar(blob, `relatorio-parcial-${this.hoje()}.pdf`);
  }

  private salvar(blob: Blob, nome: string): void {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = nome;
    link.click();
    URL.revokeObjectURL(url);
  }

  private hoje(): string {
    return new Date().toISOString().slice(0, 10);
  }
}
