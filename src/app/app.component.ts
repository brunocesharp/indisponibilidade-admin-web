import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { TceFooterComponent, TceMenuComponent, TceToolbarComponent } from '@tce/tce-components';
import { TceHttpLoadingService } from '@tce/tce-http';
import { TceAutenticacaoService } from '@tce/tce-proxy';

/**
 * Shell do Portal Administrativo: layout corporativo (toolbar + menu + footer)
 * com indicador de loading centralizado (tce-http).
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AsyncPipe, TceToolbarComponent, TceMenuComponent, TceFooterComponent],
  template: `
    <tce-toolbar (logout)="onLogout()"></tce-toolbar>
    <tce-menu></tce-menu>

    @if (loading$ | async) {
      <div class="loading-overlay" aria-busy="true">Carregando…</div>
    }

    <main class="p-4">
      <router-outlet></router-outlet>
    </main>

    <tce-footer></tce-footer>
  `,
})
export class AppComponent {
  private readonly loadingService = inject(TceHttpLoadingService);
  private readonly authService = inject(TceAutenticacaoService);

  loading$ = this.loadingService.getLoad();

  onLogout(): void {
    this.authService.logout().subscribe();
  }
}
