import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { Servico } from '../../../core/models/servico.model';
import { ServicoFormComponent, SalvarServicoEvento } from './servico-form.component';

describe('ServicoFormComponent', () => {
  let fixture: ComponentFixture<ServicoFormComponent>;
  let component: ServicoFormComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServicoFormComponent, NoopAnimationsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(ServicoFormComponent);
    component = fixture.componentInstance;
  });

  it('modo inclusão: formulário inválido quando sistema e URL vazios', () => {
    component.servico = null;
    component.visible = true;
    component.ngOnChanges({
      visible: { currentValue: true, previousValue: false, firstChange: true, isFirstChange: () => true },
    });

    expect(component.modo).toBe('incluir');
    expect(component.form.valid).toBeFalse();
  });

  it('URL sem http:// deve invalidar por pattern', () => {
    component.servico = null;
    component.ngOnChanges({
      servico: { currentValue: null, previousValue: undefined, firstChange: true, isFirstChange: () => true },
    });

    component.form.patchValue({ codSistema: 'SIS', urlHealthcheck: 'sistema.tce/health' });
    expect(component.form.get('urlHealthcheck')?.hasError('pattern')).toBeTrue();
  });

  it('modo edição: pré-carrega URL e pais do serviço', () => {
    const servico: Servico = {
      id: 1,
      codSistema: 'SIS-ETCE',
      sigla: 'E-TCE',
      nome: 'Portal E-TCE',
      urlHealthcheck: 'https://etce.tce/health',
      status: 'A',
      dataInclusao: '2026-07-01',
      pais: [{ idServico: 2, sigla: 'CP', nome: 'Consulta Processual' }],
    };
    component.servico = servico;
    component.ngOnChanges({
      servico: { currentValue: servico, previousValue: null, firstChange: true, isFirstChange: () => true },
    });

    expect(component.modo).toBe('editar');
    expect(component.form.get('urlHealthcheck')?.value).toBe('https://etce.tce/health');
    expect(component.idsPaisSelecionados).toEqual([2]);
  });

  it('submit válido em inclusão emite evento incluir com payload', () => {
    let emitido: SalvarServicoEvento | undefined;
    component.salvar.subscribe((e) => (emitido = e));

    component.servico = null;
    component.ngOnChanges({
      servico: { currentValue: null, previousValue: undefined, firstChange: true, isFirstChange: () => true },
    });
    component.form.patchValue({
      codSistema: 'SIS-ETCE',
      sigla: 'E-TCE',
      nome: 'Portal E-TCE',
      urlHealthcheck: 'https://etce.tce/health',
    });
    component.onPaisChange([2, 3]);
    component.onSubmit();

    expect(emitido?.modo).toBe('incluir');
    expect(emitido?.incluir?.codSistema).toBe('SIS-ETCE');
    expect(emitido?.incluir?.idsPais).toEqual([2, 3]);
  });

  it('submit inválido não emite evento', () => {
    let chamou = false;
    component.salvar.subscribe(() => (chamou = true));

    component.servico = null;
    component.ngOnChanges({
      servico: { currentValue: null, previousValue: undefined, firstChange: true, isFirstChange: () => true },
    });
    component.form.patchValue({ codSistema: '', urlHealthcheck: '' });
    component.onSubmit();

    expect(chamou).toBeFalse();
  });
});
