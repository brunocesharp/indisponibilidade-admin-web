import { TceAuthenticationPrivateGuard, TceAuthorizationPrivateGuard } from '@tce/tce-proxy';

/**
 * "AdminGuard" da aplicação — proteção de rotas restritas ao perfil Administrador (F7 / Cenário 3):
 * exige autenticação SSO e a claim `listaGruposSistema = PRT_SRV_ADMINISTRADORES`. A verificação da
 * claim é feita pelo `TceAuthorizationPrivateGuard` corporativo com base em `data.requiredRoles`;
 * usuário não autenticado é redirecionado ao login do Portal pelo `TceAuthenticationPrivateGuard`.
 */
export const PERFIL_ADMINISTRADOR = 'PRT_SRV_ADMINISTRADORES';

/** Guards a aplicar em rotas administrativas. */
export const ADMIN_GUARDS = [TceAuthenticationPrivateGuard, TceAuthorizationPrivateGuard];

/** `data` a aplicar em rotas administrativas (perfil exigido). */
export const ADMIN_ROUTE_DATA = { requiredRoles: [PERFIL_ADMINISTRADOR] };
