import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MultiSelectModule } from 'primeng/multiselect';

import { Servico } from '../../../../core/models/servico.model';

/**
 * Componente de apresentação (OnPush) para seleção de serviços pai na hierarquia (RN-1.4).
 * Não conhece regras de negócio nem faz chamadas HTTP: recebe as opções e a seleção atual,
 * e emite a nova seleção.
 */
@Component({
  selector: 'app-hierarquia-selector',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, MultiSelectModule],
  template: `
    <div class="flex flex-col gap-1">
      <label for="pais" class="font-medium">Serviços pai (hierarquia)</label>
      <p-multiSelect
        inputId="pais"
        [options]="opcoes"
        [ngModel]="selecionados"
        (ngModelChange)="onChange($event)"
        optionLabel="nome"
        optionValue="id"
        [filter]="true"
        [disabled]="disabled"
        placeholder="Selecione um ou mais serviços pai"
        emptyMessage="Nenhum serviço ativo disponível como pai"
        styleClass="w-full"
      >
        <ng-template let-servico pTemplate="item">
          <span>{{ servico.sigla }} — {{ servico.nome }}</span>
        </ng-template>
      </p-multiSelect>
      <small class="text-gray-500">Um serviço pode ter múltiplos pais.</small>
    </div>
  `,
})
export class HierarquiaSelectorComponent {
  /** Serviços ativos que podem ser selecionados como pai. */
  @Input() opcoes: Servico[] = [];

  /** IDs dos pais atualmente selecionados. */
  @Input() selecionados: number[] = [];

  @Input() disabled = false;

  /** Emite a nova lista de IDs selecionados. */
  @Output() selecionadosChange = new EventEmitter<number[]>();

  onChange(ids: number[]): void {
    this.selecionadosChange.emit(ids ?? []);
  }
}
