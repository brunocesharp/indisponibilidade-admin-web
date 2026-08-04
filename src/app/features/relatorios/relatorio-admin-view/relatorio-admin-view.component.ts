import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RelatorioAdmin } from '../../../core/models/relatorio-admin.model';

/**
 * Componente de apresentação (OnPush) do relatório do administrador: sistemas com hierarquia (pais),
 * períodos e total; indicação de "em andamento" no parcial; botão de download (PDF ou Parcial).
 */
@Component({
  selector: 'app-relatorio-admin-view',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="flex flex-col gap-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-lg font-semibold">
            Relatório de {{ relatorio.dataReferencia | date: 'dd/MM/yyyy' }}
            @if (relatorio.parcial) {
              <span class="ml-2 text-sm font-medium text-amber-700">(parcial — em andamento)</span>
            }
          </h2>
        </div>
        <button
          type="button"
          class="px-4 py-2 rounded-md bg-red-700 text-white text-sm font-medium hover:bg-red-800"
          (click)="baixar.emit()"
        >
          {{ relatorio.parcial ? 'Baixar Parcial' : 'Baixar PDF' }}
        </button>
      </div>

      @for (sistema of relatorio.sistemas; track sistema.sigla) {
        <div class="rounded-lg border border-neutral-200 overflow-hidden">
          <div class="bg-neutral-50 px-4 py-2">
            <span class="font-semibold text-neutral-800">{{ sistema.sigla }} — {{ sistema.nome }}</span>
            @if (sistema.pais.length) {
              <span class="ml-2 text-xs italic text-neutral-500">Hierarquia (pai): {{ sistema.pais.join(', ') }}</span>
            }
          </div>
          <table class="w-full text-sm">
            <thead class="bg-neutral-100 text-neutral-600">
              <tr>
                <th class="text-left px-4 py-2">Início</th>
                <th class="text-left px-4 py-2">Término</th>
                <th class="text-left px-4 py-2">Tempo</th>
              </tr>
            </thead>
            <tbody>
              @for (p of sistema.periodos; track p.inicio) {
                <tr class="border-t border-neutral-100">
                  <td class="px-4 py-2">{{ p.inicio | date: 'dd/MM/yyyy HH:mm' }}</td>
                  <td class="px-4 py-2">{{ p.fim ? (p.fim | date: 'dd/MM/yyyy HH:mm') : '— (em andamento)' }}</td>
                  <td class="px-4 py-2">{{ p.duracaoMinutos != null ? p.duracaoMinutos + ' min' : '—' }}</td>
                </tr>
              }
              <tr class="border-t border-neutral-200 bg-neutral-50 font-semibold">
                <td class="px-4 py-2" colspan="2">Indisponibilidade total do dia</td>
                <td class="px-4 py-2 text-red-700">{{ sistema.totalMinutos }} min</td>
              </tr>
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
})
export class RelatorioAdminViewComponent {
  @Input({ required: true }) relatorio!: RelatorioAdmin;
  @Output() baixar = new EventEmitter<void>();
}
