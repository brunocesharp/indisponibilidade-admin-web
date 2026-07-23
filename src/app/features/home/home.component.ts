import { Component } from '@angular/core';

/**
 * Página inicial do Portal Administrativo (placeholder da Entrega 0).
 * Entrega 1 adiciona a feature /servicos (gerenciamento de serviços monitorados);
 * Entrega 5 adiciona a consulta de relatórios do administrador.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <section class="flex flex-col gap-2">
      <h1 class="text-2xl font-semibold">Monitoramento de Indisponibilidade</h1>
      <p>Portal Administrativo — TCE-MG.</p>
    </section>
  `,
})
export class HomeComponent {}
