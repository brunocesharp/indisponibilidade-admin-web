import { TestBed } from '@angular/core/testing';
import { TceHttpService } from '@tce/tce-http';

import { environment } from '../../../environments/environment';
import { RelatorioAdminService } from './relatorio-admin.service';

describe('RelatorioAdminService', () => {
  let service: RelatorioAdminService;
  let http: jasmine.SpyObj<TceHttpService>;
  const base = `${environment.apiUrl}/relatorios`;

  beforeEach(() => {
    const spy = jasmine.createSpyObj<TceHttpService>('TceHttpService', ['get$', 'post$']);
    TestBed.configureTestingModule({
      providers: [RelatorioAdminService, { provide: TceHttpService, useValue: spy }],
    });
    service = TestBed.inject(RelatorioAdminService);
    http = TestBed.inject(TceHttpService) as jasmine.SpyObj<TceHttpService>;

    spyOn(URL, 'createObjectURL').and.returnValue('blob:fake');
    spyOn(URL, 'revokeObjectURL');
  });

  it('consultarPorData deve chamar GET /admin com filtro de data', () => {
    http.get$.and.resolveTo(null);
    service.consultarPorData('2026-07-22');
    expect(http.get$).toHaveBeenCalledWith(`${base}/admin`, { filter: { data: '2026-07-22' } });
  });

  it('consultarParcial deve chamar GET /admin/parcial', () => {
    http.get$.and.resolveTo(null);
    service.consultarParcial();
    expect(http.get$).toHaveBeenCalledWith(`${base}/admin/parcial`);
  });

  it('baixarPdf deve chamar GET /admin/pdf como blob', async () => {
    http.get$.and.resolveTo(new Blob(['%PDF'], { type: 'application/pdf' }));
    await service.baixarPdf('2026-07-22');
    expect(http.get$).toHaveBeenCalledWith(`${base}/admin/pdf`, {
      filter: { data: '2026-07-22' },
      responseType: 'blob',
    });
  });

  it('baixarParcial deve chamar POST /parcial como blob', async () => {
    http.post$.and.resolveTo(new Blob(['%PDF'], { type: 'application/pdf' }));
    await service.baixarParcial();
    expect(http.post$).toHaveBeenCalledWith(`${base}/parcial`, {}, { responseType: 'blob' });
  });
});
