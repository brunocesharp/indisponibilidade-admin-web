import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { Servico } from '../../../../../core/models/servico.model';

/**
 * Componente de apresentação (OnPush) para seleção de serviços pai na hierarquia (RN-1.4).
 * Não conhece regras de negócio nem faz chamadas HTTP: recebe as opções e a seleção atual,
 * e emite a nova seleção a cada inclusão/remoção de pai (um por vez, via combo + botão Adicionar).
 */
@Component({
  selector: 'app-hierarquia-selector',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, SelectModule, ButtonModule],
  templateUrl: './hierarquia-selector.component.html',
})
export class HierarquiaSelectorComponent {
  /** Serviços ativos que podem ser selecionados como pai. */
  @Input() opcoes: Servico[] = [];

  /** IDs dos pais atualmente selecionados. */
  @Input() selecionados: number[] = [];

  @Input() disabled = false;

  /** Emite a nova lista de IDs selecionados. */
  @Output() selecionadosChange = new EventEmitter<number[]>();

  /** Pai escolhido no combo, ainda não adicionado à seleção. */
  idParaAdicionar: number | null = null;

  /** Serviços já selecionados como pai, na ordem em que foram adicionados. */
  get paisSelecionados(): Servico[] {
    return this.selecionados
      .map((id) => this.opcoes.find((o) => o.id === id))
      .filter((s): s is Servico => !!s);
  }

  /** Opções do combo: exclui os pais já selecionados. */
  get opcoesDisponiveis(): Servico[] {
    return this.opcoes.filter((o) => !this.selecionados.includes(o.id));
  }

  adicionar(): void {
    if (this.idParaAdicionar == null) {
      return;
    }
    this.selecionadosChange.emit([...this.selecionados, this.idParaAdicionar]);
    this.idParaAdicionar = null;
  }

  remover(id: number): void {
    this.selecionadosChange.emit(this.selecionados.filter((selecionado) => selecionado !== id));
  }
}
