import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TceBreadCrumbComponent, TceLayoutService } from '@tce/tce-components';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-public',
  templateUrl: './public.component.html',
  imports: [CommonModule, RouterOutlet, TceBreadCrumbComponent, FooterComponent],
})
export class PublicComponent {
  public tceLayoutService = inject(TceLayoutService);
  public usarBreadcrumbFixo = true;
  public isBreadcrumbVisivel = signal(true);

  public onBreadcrumbChange(exibir: boolean): void {
    this.isBreadcrumbVisivel.set(exibir);
  }
}
