import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TceBreadCrumbComponent, TceLayoutService } from '@tce/tce-components';
import { FooterComponent } from './_layout/footer/footer.component';
import { MenuComponent } from './_layout/menu/menu.component';
import { ToolbarComponent } from './_layout/toolbar/toolbar.component';

@Component({
  selector: 'app-private',
  templateUrl: './private.component.html',
  imports: [CommonModule, RouterOutlet, ToolbarComponent, MenuComponent, FooterComponent, TceBreadCrumbComponent],
})
export class PrivateComponent {
  public tceLayoutService = inject(TceLayoutService);
  public usarBreadcrumbFixo = false;
  public isBreadcrumbVisivel = signal(true);

  public onBreadcrumbChange(exibir: boolean): void {
    this.isBreadcrumbVisivel.set(exibir);
  }
}
