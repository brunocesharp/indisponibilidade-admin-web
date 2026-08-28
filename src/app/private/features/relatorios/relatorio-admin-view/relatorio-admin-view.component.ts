import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RelatorioAdmin } from '../../../../core/models/relatorio-admin.model';


/**
 * Componente de apresentação (OnPush) do relatório do administrador: sistemas com hierarquia (pais),
 * períodos e total; indicação de "em andamento" no parcial; botão de download (PDF ou Parcial).
 */
@Component({
  selector: 'app-relatorio-admin-view',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  templateUrl: './relatorio-admin-view.component.html',
})
export class RelatorioAdminViewComponent {
  @Input({ required: true }) relatorio!: RelatorioAdmin;
  @Output() baixar = new EventEmitter<void>();
}
