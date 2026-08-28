import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';

import { provideTceHttpErrorInterceptor } from '@tce/tce-http';
import { provideTceAuthentication, TceMetodoAutenticacao, TceTipoAutenticacao } from '@tce/tce-proxy';
//import { provideTceCommonPipes, provideTceCommonServices, provideTceFormValidators } from '@tce/tce-utils';

import { routes } from './app.routes';
import { environment } from '../environments/environment';

/**
 * Portal Administrativo — rede interna, autenticado via SSO (tce-proxy).
 * O interceptor de erros HTTP padronizado (0.11) e a autenticação JWT (0.10)
 * são fornecidos pelas bibliotecas corporativas.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient(withInterceptorsFromDi()),

    // 0.11 — Interceptor global de erros HTTP + console em dev (tce-http)
    provideTceHttpErrorInterceptor(
      {
        tempoDeVidaMensagemInterceptorError: 5000,
        incluirInterceptorMensagemError: true,
        incluirInterceptorConsoleError: !environment.production,
      },
      environment,
    ),

    // // 0.10 — Autenticação SSO corporativa (JWT) — apenas no Portal Administrativo
    // provideTceAuthentication({
    //   method: TceMetodoAutenticacao.JWT,
    //   type: TceTipoAutenticacao.CORPORATIVO,
    //   endpoints: {
    //     login: '/auth/login',
    //     refresh: '/auth/refresh',
    //     logout: '/auth/logout',
    //     userInfo: '/auth/me',
    //   },
    //   storage: 'sessionStorage',
    //   autoRefresh: true,
    //   refreshThreshold: 300,
    // }),

    // // Utilitários corporativos
    // provideTceCommonServices(),
    // provideTceCommonPipes(),
    // provideTceFormValidators(),
  ],
};
