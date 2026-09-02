import { Injectable, inject } from '@angular/core';
import { TceHttpService } from '@tce/tce-http';
import { environment } from '../../../environments/environment';
import { DetalharTransparenciaPassivosResponse } from '../../models/components/exemplo-lib-tce-proxy/response/detalhar-transparencia-passivos-response.model';
import { ListarPassivosFuncionaisResponse } from '../../models/components/exemplo-lib-tce-proxy/response/listar-passivos-funcionais-response.model';

@Injectable({
  providedIn: 'root',
})
export class ExemploLibTceProxyService {
  protected tceHttpService = inject(TceHttpService);

  public async buscarPassivosFuncionais(): Promise<ListarPassivosFuncionaisResponse | null> {
    return await this.tceHttpService.get$<ListarPassivosFuncionaisResponse>(
      `${environment.apiUrlPassivosFuncionais}/passivos-funcionais?pagina=1&tamanhoPagina=20&tribunal=1`
    );
  }

  public async buscarTransparenciaPassivos(): Promise<DetalharTransparenciaPassivosResponse | null> {
    return await this.tceHttpService.get$<DetalharTransparenciaPassivosResponse>(
      `${environment.apiUrlPassivosFuncionais}/tribunais/agregado`
    );
  }
}
