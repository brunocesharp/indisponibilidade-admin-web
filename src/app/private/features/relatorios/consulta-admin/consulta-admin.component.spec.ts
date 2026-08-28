import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RelatorioAdminConsulta } from '../../../core/models/relatorio-admin.model';
import { RelatorioAdminService } from '../../../core/services/relatorio-admin.service';
import { ConsultaAdminComponent } from './consulta-admin.component';

describe('ConsultaAdminComponent', () => {
  let fixture: ComponentFixture<ConsultaAdminComponent>;
  let component: ConsultaAdminComponent;
  let service: jasmine.SpyObj<RelatorioAdminService>;

  const relatorioDisponivel = (parcial: boolean): RelatorioAdminConsulta => ({
    resultado: 'Disponivel',
    relatorio: { dataReferencia: '2026-07-22', parcial, sistemas: [] },
  });

  beforeEach(async () => {
    service = jasmine.createSpyObj<RelatorioAdminService>('RelatorioAdminService', [
      'consultarPorData',
      'consultarParcial',
      'baixarPdf',
      'baixarParcial',
    ]);

    await TestBed.configureTestingModule({
      imports: [ConsultaAdminComponent],
      providers: [{ provide: RelatorioAdminService, useValue: service }],
    }).compileComponents();

    fixture = TestBed.createComponent(ConsultaAdminComponent);
    component = fixture.componentInstance;
  });

  it('consultar por data preenche a consulta', async () => {
    service.consultarPorData.and.resolveTo(relatorioDisponivel(false));
    component.data = '2026-07-22';
    await component.consultar();
    expect(service.consultarPorData).toHaveBeenCalledWith('2026-07-22');
    expect(component.consulta?.resultado).toBe('Disponivel');
  });

  it('gerar parcial usa o endpoint de parcial', async () => {
    service.consultarParcial.and.resolveTo(relatorioDisponivel(true));
    await component.gerarParcial();
    expect(service.consultarParcial).toHaveBeenCalled();
    expect(component.consulta?.relatorio?.parcial).toBeTrue();
  });

  it('baixar aciona baixarPdf quando o relatório é concluído', async () => {
    component.data = '2026-07-22';
    component.consulta = relatorioDisponivel(false);
    await component.baixar();
    expect(service.baixarPdf).toHaveBeenCalledWith('2026-07-22');
    expect(service.baixarParcial).not.toHaveBeenCalled();
  });

  it('baixar aciona baixarParcial quando o relatório é parcial', async () => {
    component.consulta = relatorioDisponivel(true);
    await component.baixar();
    expect(service.baixarParcial).toHaveBeenCalled();
    expect(service.baixarPdf).not.toHaveBeenCalled();
  });

  it('sem data não consulta', async () => {
    component.data = '';
    await component.consultar();
    expect(service.consultarPorData).not.toHaveBeenCalled();
  });
});
