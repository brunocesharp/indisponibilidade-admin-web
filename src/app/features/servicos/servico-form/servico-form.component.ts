import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  inject,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';

import {
  EditarServicoRequest,
  IncluirServicoRequest,
  Servico,
  SistemaDisponivel,
} from '../../../core/models/servico.model';
import { HierarquiaSelectorComponent } from '../components/hierarquia-selector/hierarquia-selector.component';

/** Formato do evento de salvamento emitido pelo formulário. */
export interface SalvarServicoEvento {
  modo: 'incluir' | 'editar';
  id?: number;
  incluir?: IncluirServicoRequest;
  editar?: EditarServicoRequest;
}

/**
 * Formulário reativo de inclusão/edição de serviço monitorado (F1 / Cenários 1, 2 e 7).
 * Valida obrigatoriedade e formato da URL de healthcheck (RN-1.2); a verificação de que a URL
 * responde 200–204 (RN-1.3) é feita no backend, e a mensagem retornada é exibida pelo interceptor.
 */
@Component({
  selector: 'app-servico-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DialogModule,
    DropdownModule,
    InputTextModule,
    ButtonModule,
    HierarquiaSelectorComponent,
  ],
  template: `
    <p-dialog
      [visible]="visible"
      (visibleChange)="onVisibleChange($event)"
      [modal]="true"
      [style]="{ width: '640px' }"
      [header]="modo === 'incluir' ? 'Incluir serviço' : 'Editar serviço'"
      [draggable]="false"
      [resizable]="false"
    >
      <form [formGroup]="form" class="flex flex-col gap-4" (ngSubmit)="onSubmit()">
        @if (modo === 'incluir') {
          <div class="flex flex-col gap-1">
            <label for="sistema" class="font-medium">Sistema (inventário do Portal)</label>
            <p-dropdown
              inputId="sistema"
              [options]="disponiveis"
              formControlName="codSistema"
              optionLabel="nome"
              optionValue="codSistema"
              [filter]="true"
              placeholder="Selecione o sistema"
              emptyMessage="Nenhum sistema disponível para inclusão"
              styleClass="w-full"
              (onChange)="onSistemaSelecionado($event.value)"
            ></p-dropdown>
          </div>
        } @else {
          <div class="flex flex-col gap-1">
            <span class="font-medium">Sistema</span>
            <span>{{ form.get('sigla')?.value }} — {{ form.get('nome')?.value }}</span>
          </div>
        }

        <div class="flex flex-col gap-1">
          <label for="url" class="font-medium">URL do healthcheck</label>
          <input
            id="url"
            type="text"
            pInputText
            formControlName="urlHealthcheck"
            placeholder="https://sistema.tce.mg.gov.br/health"
            class="w-full"
          />
          @if (urlInvalida) {
            <small class="text-red-600">{{ mensagemUrl }}</small>
          }
        </div>

        <app-hierarquia-selector
          [opcoes]="servicosAtivosDisponiveis"
          [selecionados]="idsPaisSelecionados"
          (selecionadosChange)="onPaisChange($event)"
        ></app-hierarquia-selector>
      </form>

      <ng-template pTemplate="footer">
        <p-button label="Cancelar" severity="secondary" [text]="true" (onClick)="onCancelar()"></p-button>
        <p-button
          label="Salvar"
          icon="pi pi-check"
          [disabled]="form.invalid"
          (onClick)="onSubmit()"
        ></p-button>
      </ng-template>
    </p-dialog>
  `,
})
export class ServicoFormComponent implements OnChanges {
  private readonly fb = inject(FormBuilder);

  /** Serviço em edição; null para inclusão. */
  @Input() servico: Servico | null = null;

  /** Sistemas disponíveis para inclusão (modo incluir). */
  @Input() disponiveis: SistemaDisponivel[] = [];

  /** Serviços ativos, candidatos a pai. */
  @Input() servicosAtivos: Servico[] = [];

  @Input() visible = false;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() salvar = new EventEmitter<SalvarServicoEvento>();

  modo: 'incluir' | 'editar' = 'incluir';
  idsPaisSelecionados: number[] = [];

  readonly form = this.fb.nonNullable.group({
    codSistema: ['', Validators.required],
    sigla: [''],
    nome: [''],
    urlHealthcheck: [
      '',
      [Validators.required, Validators.pattern(/^https?:\/\/.+/i)],
    ],
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['servico'] || changes['visible']) {
      this.reconfigurar();
    }
  }

  /** Serviços ativos elegíveis como pai (exclui o próprio serviço em edição). */
  get servicosAtivosDisponiveis(): Servico[] {
    return this.servicosAtivos.filter((s) => s.id !== this.servico?.id);
  }

  get urlInvalida(): boolean {
    const control = this.form.get('urlHealthcheck');
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  get mensagemUrl(): string {
    const control = this.form.get('urlHealthcheck');
    if (control?.hasError('required')) return 'A URL do healthcheck é obrigatória.';
    if (control?.hasError('pattern')) return 'Informe uma URL válida (começando com http:// ou https://).';
    return '';
  }

  onSistemaSelecionado(codSistema: string): void {
    const sistema = this.disponiveis.find((s) => s.codSistema === codSistema);
    if (sistema) {
      this.form.patchValue({ sigla: sistema.sigla, nome: sistema.nome });
    }
  }

  onPaisChange(ids: number[]): void {
    this.idsPaisSelecionados = ids;
  }

  onVisibleChange(visible: boolean): void {
    this.visible = visible;
    this.visibleChange.emit(visible);
  }

  onCancelar(): void {
    this.onVisibleChange(false);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const valor = this.form.getRawValue();

    if (this.modo === 'incluir') {
      this.salvar.emit({
        modo: 'incluir',
        incluir: {
          codSistema: valor.codSistema,
          sigla: valor.sigla,
          nome: valor.nome,
          urlHealthcheck: valor.urlHealthcheck,
          idsPais: this.idsPaisSelecionados,
        },
      });
    } else if (this.servico) {
      this.salvar.emit({
        modo: 'editar',
        id: this.servico.id,
        editar: {
          urlHealthcheck: valor.urlHealthcheck,
          idsPais: this.idsPaisSelecionados,
        },
      });
    }
  }

  private reconfigurar(): void {
    if (this.servico) {
      this.modo = 'editar';
      this.idsPaisSelecionados = this.servico.pais.map((p) => p.idServico);
      this.form.reset({
        codSistema: this.servico.codSistema,
        sigla: this.servico.sigla,
        nome: this.servico.nome,
        urlHealthcheck: this.servico.urlHealthcheck,
      });
      this.form.get('codSistema')?.clearValidators();
      this.form.get('codSistema')?.updateValueAndValidity();
    } else {
      this.modo = 'incluir';
      this.idsPaisSelecionados = [];
      this.form.reset({ codSistema: '', sigla: '', nome: '', urlHealthcheck: '' });
      this.form.get('codSistema')?.setValidators(Validators.required);
      this.form.get('codSistema')?.updateValueAndValidity();
    }
  }
}
