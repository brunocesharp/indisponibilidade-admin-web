import { Component, inject } from '@angular/core';
import { TceAutenticacaoService, TceMetodoAutenticacao, TceTipoAutenticacao } from '@tce/tce-proxy';
import { TceCommonModules } from '@tce/tce-utils';

@Component({
  standalone: true,
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  imports: [TceCommonModules],
})
export class LoginComponent {
  private readonly tceAutenticacaoService = inject(TceAutenticacaoService);

  public solicitarLoginAD(): void {
    this.tceAutenticacaoService.solicitar({
      tipo: TceTipoAutenticacao.INTERNO,
      metodo: TceMetodoAutenticacao.PAGINA,
    });
  }

  public async solicitarLoginGOV(): Promise<void> {
    await this.tceAutenticacaoService
      .solicitar({
        tipo: TceTipoAutenticacao.EXTERNO,
        metodo: TceMetodoAutenticacao.PAGINA,
      })
      .then((autenticado: boolean) => {
        console.log(autenticado);
      });
  }

  public async solicitarLoginCertificadoDigital(): Promise<void> {
    await this.tceAutenticacaoService.solicitar({
      tipo: TceTipoAutenticacao.CERTIFICADO,
      metodo: TceMetodoAutenticacao.PAGINA,
    });
  }

  public async redirecionarRotaPublica(): Promise<void> {
    this.tceAutenticacaoService.solicitar({
      tipo: TceTipoAutenticacao.PUBLICO,
      metodo: TceMetodoAutenticacao.PAGINA,
    });
  }
}
