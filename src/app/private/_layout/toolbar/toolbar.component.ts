import { Component, inject, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TceToolbarComponent } from '@tce/tce-components';
import { TceAutenticacaoService } from '@tce/tce-proxy';
import { TceCommonModules, TceSigla } from '@tce/tce-utils';
import { PopoverModule } from 'primeng/popover';
import { ToolbarModule } from 'primeng/toolbar';
import { TooltipModule } from 'primeng/tooltip';
import { DetalharUsuarioResponse } from '../../../models/components/usuario/response/detalhar-usuario-response.model';
import { VALORES } from '../../../models/constants/valores.constants';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  imports: [TceCommonModules, ToolbarModule, PopoverModule, TooltipModule, RouterModule, TceToolbarComponent],
})
export class ToolbarComponent implements OnInit {
  private readonly tceAutenticacaoService = inject(TceAutenticacaoService);
  public usuarioLogado?: DetalharUsuarioResponse;
  public constantesValores = VALORES;

  public ngOnInit(): void {
    this.dadosUsuarioLogado();
  }

  private async dadosUsuarioLogado(): Promise<void> {
    this.usuarioLogado = {
      nome: this.tceAutenticacaoService.usuarioAutenticado?.nome,
      perfis: this.tceAutenticacaoService.usuarioAutenticado?.perfis?.join(', '),
      orgao: this.tceAutenticacaoService.usuarioAutenticado?.orgao,
      foto: {
        content: TceSigla.gerarComAvatar(this.tceAutenticacaoService.usuarioAutenticado?.nome).avatar,
      },
    };
  }

  public sair(): void {
    this.tceAutenticacaoService.logout();
  }
}
