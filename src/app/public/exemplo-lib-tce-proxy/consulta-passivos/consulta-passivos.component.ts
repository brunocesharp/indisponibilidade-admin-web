import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TceEscalaNumerosPipe } from '@tce/tce-utils';
import { TableModule } from 'primeng/table';
import { PassivoFuncionalItem } from '../../../models/components/exemplo-lib-tce-proxy/response/listar-passivos-funcionais-response.model';
import { ExemploLibTceProxyService } from '../exemplo-lib-tce-proxy.service';

@Component({
  selector: 'app-consulta-passivos',
  templateUrl: './consulta-passivos.component.html',
  imports: [CommonModule, TableModule, FormsModule],
})
export class ConsultaPassivosComponent implements OnInit {
  private exemploLibTceProxyService = inject(ExemploLibTceProxyService);
  private tceEscalaNumerosPipe = new TceEscalaNumerosPipe();

  public itens: PassivoFuncionalItem[] = [];

  public async ngOnInit(): Promise<void> {
    await this.buscarDados();
  }

  public async buscarDados(): Promise<void> {
    const response = await this.exemploLibTceProxyService.buscarPassivosFuncionais();
    this.itens = response?.itens ?? [];
  }

  public formatarValor(value: number | undefined): string {
    if (value === undefined || value === null) return '-';
    return `R$ ${this.tceEscalaNumerosPipe.transform(value, 1)}`;
  }
}
