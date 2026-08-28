import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TceAutenticacaoService, TceMetodoAutenticacao, TceTipoAutenticacao } from '@tce/tce-proxy';

/**
 * Tela pública de login do Portal Administrativo — ponto de entrada para
 * usuários não autenticados, que solicitam o SSO corporativo via AD.
 */
@Component({
  selector: 'app-login',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private readonly tceAutenticacaoService = inject(TceAutenticacaoService);

  public solicitarLoginInternoAD(): void {
    this.tceAutenticacaoService.solicitar({ tipo: TceTipoAutenticacao.INTERNO, metodo: TceMetodoAutenticacao.PAGINA });
  }
}
