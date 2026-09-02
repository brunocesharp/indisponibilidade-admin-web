import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TceEscalaNumerosPipe } from '@tce/tce-utils';
import { ButtonModule } from 'primeng/button';
import { DetalharTransparenciaPassivosResponse } from '../../../models/components/exemplo-lib-tce-proxy/response/detalhar-transparencia-passivos-response.model';
import { ExemploLibTceProxyService } from '../exemplo-lib-tce-proxy.service';

@Component({
  selector: 'app-transparencia-passivos',
  templateUrl: './transparencia-passivos.component.html',
  imports: [CommonModule, ButtonModule, FormsModule],
})
export class TransparenciaPassivosComponent implements OnInit {
  private exemploLibTceProxyService = inject(ExemploLibTceProxyService);
  private tceEscalaNumerosPipe = new TceEscalaNumerosPipe();

  public dadosPassivos: DetalharTransparenciaPassivosResponse | null = null;

  public async ngOnInit(): Promise<void> {
    await this.buscarDados();
  }

  public async buscarDados(): Promise<void> {
    this.dadosPassivos = await this.exemploLibTceProxyService.buscarTransparenciaPassivos();
  }

  public formatarValor(value: number | undefined): string {
    if (value === undefined || value === null) return '-';
    return `R$ ${this.tceEscalaNumerosPipe.transform(value, 1)}`;
  }
}
