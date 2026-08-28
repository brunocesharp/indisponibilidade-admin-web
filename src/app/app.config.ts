import { registerLocaleData } from '@angular/common';
import ptBr from '@angular/common/locales/pt';
import { ApplicationConfig } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import Lara from '@primeuix/themes/lara';
import { provideTceHttpErrorInterceptor } from '@tce/tce-http';
import { provideTceAuthentication } from '@tce/tce-proxy';
import { TCE_COMMON_PROVIDERS, provideTceMensagemServiceConfig } from '@tce/tce-utils';
import { providePrimeNG } from 'primeng/config';
import { environment } from '../environments/environment';
import { routes } from './app.routes';

registerLocaleData(ptBr);

export const appConfig: ApplicationConfig = {
  providers: [
    TCE_COMMON_PROVIDERS,
    provideTceMensagemServiceConfig({
      limparMensagensToastAlterarRota: true,
    }),
    provideTceAuthentication(
      {
        incluirInterceptorPrivado: true,
        incluirMensagemQueryParamsNoRedirecionamentoQuandoNaoAutorizado: false,
        urlRedirecionamentoQuandoNaoAutorizado: undefined,
        rotaRedirecionamentoQuandoNaoAutorizado: ['login'],
        incluirInterceptorPublico: false,
        rotasParaDesconsiderarNoInterceptorPublico: [],
      },
      environment
    ),
    provideTceHttpErrorInterceptor(
      {
        incluirInterceptorMensagemError: true,
        incluirInterceptorConsoleError: true,
        tempoDeVidaMensagemInterceptorError: 3000,
      },
      environment
    ),
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled',
      })
    ),
    providePrimeNG({
      ripple: true,
      theme: {
        preset: Lara,
        options: {
          darkModeSelector: 'none',
          cssLayer: {
            name: 'primeng',
            order: 'theme, base, primeng',
          },
        },
      },
    }),
  ],
};
