import { TestBed } from '@angular/core/testing';
import { TceHttpService } from '@tce/tce-http';

import { environment } from '../../../environments/environment';
import { IncluirServicoRequest } from '../models/servico.model';
import { ServicoService } from './servico.service';

describe('ServicoService', () => {
  let service: ServicoService;
  let http: jasmine.SpyObj<TceHttpService>;
  const base = `${environment.apiUrl}/servicos`;

  beforeEach(() => {
    const spy = jasmine.createSpyObj<TceHttpService>('TceHttpService', [
      'get$',
      'post$',
      'put$',
      'delete$',
    ]);

    TestBed.configureTestingModule({
      providers: [ServicoService, { provide: TceHttpService, useValue: spy }],
    });

    service = TestBed.inject(ServicoService);
    http = TestBed.inject(TceHttpService) as jasmine.SpyObj<TceHttpService>;
  });

  it('listar deve chamar GET na base', () => {
    http.get$.and.resolveTo([]);
    service.listar();
    expect(http.get$).toHaveBeenCalledWith(base);
  });

  it('listarDisponiveis deve chamar GET em /disponiveis', () => {
    http.get$.and.resolveTo([]);
    service.listarDisponiveis();
    expect(http.get$).toHaveBeenCalledWith(`${base}/disponiveis`);
  });

  it('incluir deve chamar POST na base com o payload', () => {
    const payload: IncluirServicoRequest = {
      codSistema: 'SIS',
      sigla: 'S',
      nome: 'Sistema',
      urlHealthcheck: 'https://s.tce/health',
      idsPais: [],
    };
    http.post$.and.resolveTo({} as never);
    service.incluir(payload);
    expect(http.post$).toHaveBeenCalledWith(base, payload);
  });

  it('editar deve chamar PUT em /{id}', () => {
    http.put$.and.resolveTo({} as never);
    service.editar(7, { urlHealthcheck: 'https://s.tce/health', idsPais: [] });
    expect(http.put$).toHaveBeenCalledWith(`${base}/7`, {
      urlHealthcheck: 'https://s.tce/health',
      idsPais: [],
    });
  });

  it('inativar deve chamar POST em /{id}/inativar', () => {
    http.post$.and.resolveTo(undefined as never);
    service.inativar(3);
    expect(http.post$).toHaveBeenCalledWith(`${base}/3/inativar`, {});
  });

  it('reativar deve chamar POST em /{id}/reativar com a decisão de hierarquia', () => {
    http.post$.and.resolveTo(undefined as never);
    service.reativar(3, { restaurarHierarquia: true });
    expect(http.post$).toHaveBeenCalledWith(`${base}/3/reativar`, { restaurarHierarquia: true });
  });

  it('remover deve chamar DELETE em /{id}', () => {
    http.delete$.and.resolveTo(undefined as never);
    service.remover(9);
    expect(http.delete$).toHaveBeenCalledWith(`${base}/9`);
  });
});
