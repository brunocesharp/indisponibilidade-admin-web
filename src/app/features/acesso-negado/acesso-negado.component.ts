import { Component } from '@angular/core';

@Component({
  selector: 'app-acesso-negado',
  standalone: true,
  template: `
    <section class="flex flex-col items-center gap-2 py-16">
      <h1 class="text-2xl font-semibold">Acesso negado</h1>
      <p>Você não possui o perfil necessário (PRT_SRV_ADMINISTRADORES) para acessar este portal.</p>
    </section>
  `,
})
export class AcessoNegadoComponent {}
