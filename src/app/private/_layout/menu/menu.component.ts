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
        label: this.translateService.instant('MENU.MENU001'),
        icon: 'pi pi-send text-primary',
        id: ROTAS.EXEMPLO_LIB_TCE_HTTP,
        routerLink: [ROTAS.EXEMPLO_LIB_TCE_HTTP],
      },
      {
        label: this.translateService.instant('MENU.MENU016'),
        icon: 'pi pi-shield text-primary',
        id: ROTAS.EXEMPLO_LIB_TCE_PROXY_ADM,
        routerLink: [ROTAS.EXEMPLO_LIB_TCE_PROXY_ADM],
        tceAuthorization: { siglaMenu: 'TI-A_MN_M_P_2', perfis: ['TI-A_ADMINISTRADOR'] },
      },
      {
        label: this.translateService.instant('MENU.MENU011'),
        icon: 'pi pi-shield text-primary',
        id: ROTAS.EXEMPLO_LIB_TCE_PROXY,
        tceAuthorization: { siglaMenu: 'TI-A_MN_M_P' },
        expanded: false,
        items: [
          {
            icon: 'pi pi-sign-in text-primary',
            label: this.translateService.instant('MENU.MENU012'),
            routerLink: [ROTAS.EXEMPLO_LIB_TCE_PROXY, ROTAS.AUTHENTICATION],
          },
          {
            icon: 'pi pi-lock text-primary',
            label: this.translateService.instant('MENU.MENU013'),
            routerLink: [ROTAS.EXEMPLO_LIB_TCE_PROXY, ROTAS.AUTHORIZATION],
          },
          {
            icon: 'pi pi-key text-primary',
            label: this.translateService.instant('MENU.MENU014'),
            routerLink: [ROTAS.EXEMPLO_LIB_TCE_PROXY, ROTAS.AUTHORIZATION_DIRECTIVE],
            tceAuthorization: { siglaMenu: 'TI-A_MN_M_A' },
          },
        ],
      },
      {
        label: this.translateService.instant('MENU.MENU002'),
        icon: 'pi pi-wrench text-primary',
        id: ROTAS.EXEMPLO_LIB_TCE_UTILS,
        expanded: false,
        items: [
          {
            icon: 'pi pi-filter text-primary',
            label: this.translateService.instant('MENU.MENU003'),
            routerLink: [ROTAS.EXEMPLO_LIB_TCE_UTILS, ROTAS.PIPES],
          },
          {
            icon: 'pi pi-cog text-primary',
            label: this.translateService.instant('MENU.MENU004'),
            routerLink: [ROTAS.EXEMPLO_LIB_TCE_UTILS, ROTAS.SERVICES],
          },
          {
            icon: 'pi pi-code text-primary',
            label: this.translateService.instant('MENU.MENU005'),
            routerLink: [ROTAS.EXEMPLO_LIB_TCE_UTILS, ROTAS.DIRECTIVES],
          },
          {
            icon: 'pi pi-star text-primary',
            label: this.translateService.instant('MENU.MENU009'),
            routerLink: [ROTAS.EXEMPLO_LIB_TCE_UTILS, ROTAS.ICONS],
          },
        ],
      },
      {
        label: this.translateService.instant('MENU.MENU006'),
        icon: 'pi pi-th-large text-primary',
        id: ROTAS.EXEMPLO_LIB_TCE_COMPONENTS,
        expanded: false,
        items: [
          {
            icon: 'pi pi-list text-primary',
            label: this.translateService.instant('MENU.MENU007'),
            routerLink: [ROTAS.EXEMPLO_LIB_TCE_COMPONENTS, ROTAS.FORM],
          },
          {
            icon: 'pi pi-server text-primary',
            label: this.translateService.instant('MENU.MENU008'),
            routerLink: [ROTAS.EXEMPLO_LIB_TCE_COMPONENTS, ROTAS.FORM_SERVICE],
          },
          {
            icon: 'pi pi-upload text-primary',
            label: this.translateService.instant('MENU.MENU010'),
            routerLink: [ROTAS.EXEMPLO_LIB_TCE_COMPONENTS, ROTAS.FORM_FILE_UPLOAD],
          },
          {
            icon: 'pi pi-table text-primary',
            label: 'Form List',
            routerLink: [ROTAS.EXEMPLO_LIB_TCE_COMPONENTS, ROTAS.FORM_LIST],
          },
          {
            icon: 'pi pi-sitemap text-primary',
            label: this.translateService.instant('MENU.MENU015'),
            routerLink: [ROTAS.EXEMPLO_LIB_TCE_COMPONENTS, ROTAS.BREADCRUMB],
          },
        ],
      },
    ];

    this.menuItems = await this.tceAutorizacaoService.filtrarMenusPermitidos(this.menuItems);
  }
}
