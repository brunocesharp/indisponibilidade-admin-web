import { Component, inject, OnInit, ViewEncapsulation } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { TceLayoutService, TceMenuComponent } from '@tce/tce-components';
import { TceAutorizacaoService } from '@tce/tce-proxy';
import { TceCommonModules } from '@tce/tce-utils';
import { MenuItem } from 'primeng/api';
import { ROTAS } from '../../../models/constants/rotas.constants';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  encapsulation: ViewEncapsulation.None,
  imports: [TceCommonModules, TceMenuComponent],
})
export class MenuComponent implements OnInit {
  private translateService = inject(TranslateService);
  public layoutService = inject(TceLayoutService);
  public tceAutorizacaoService = inject(TceAutorizacaoService);
  public menuItems: MenuItem[] = new Array<MenuItem>();

  public async ngOnInit(): Promise<void> {
    await this.criarMenuLateral();
  }

  private async criarMenuLateral(): Promise<void> {
    this.menuItems = [
      {
        label: this.translateService.instant('MENU.MENU003'),
        icon: 'pi pi-home text-primary',
        id: ROTAS.HOME,
        routerLink: [ROTAS.HOME]
      },
      {
        label: this.translateService.instant('MENU.MENU001'),
        icon: 'pi pi-send text-primary',
        id: ROTAS.SERVICOS,
        routerLink: [ROTAS.SERVICOS]
      },
      {
        label: this.translateService.instant('MENU.MENU002'),
        icon: 'pi pi-file text-primary',
        id: ROTAS.RELATORIOS,
        routerLink: [ROTAS.RELATORIOS]
      }
    ];

    this.menuItems = await this.tceAutorizacaoService.filtrarMenusPermitidos(this.menuItems);
  }
}
