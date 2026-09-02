import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ROTAS } from '../../models/constants/rotas.constants';

interface RouteOption {
  label: string;
  value: string;
}

@Component({
  selector: 'app-exemplo-lib-tce-proxy',
  templateUrl: './exemplo-lib-tce-proxy.component.html',
  imports: [CommonModule, RouterOutlet, FormsModule, SelectButtonModule, ButtonModule],
})
export class ExemploLibTceProxyComponent {
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);

  public readonly routeOptions: RouteOption[] = [
    { label: 'Transparência Passivos', value: ROTAS.TRANSPARENCIA_PASSIVOS },
    { label: 'Consulta Passivos', value: ROTAS.CONSULTA_PASSIVOS },
  ];

  public selectedRoute = this.getInitialRoute();

  private getInitialRoute(): string {
    return this.router.url.includes(ROTAS.CONSULTA_PASSIVOS) ? ROTAS.CONSULTA_PASSIVOS : ROTAS.TRANSPARENCIA_PASSIVOS;
  }

  public onRouteChange(value: string): void {
    this.selectedRoute = value;
    this.router.navigate([value], { relativeTo: this.activatedRoute });
  }

  public voltar(): void {
    this.router.navigate(['/'], { relativeTo: this.activatedRoute.parent });
  }
}
