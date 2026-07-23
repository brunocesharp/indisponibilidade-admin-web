# indisponibilidade-admin-web

Portal Administrativo do **Monitoramento de Indisponibilidade** (TCE-MG) — Angular 20 standalone, PrimeNG 20, Tailwind 4.

Rede interna, autenticado via SSO com `@tce/tce-proxy` (perfil `PRT_SRV_ADMINISTRADORES`). Usa as bibliotecas corporativas `@tce/tce-components`, `@tce/tce-http` e `@tce/tce-utils` (registry npm interno do TCE-MG).

## Executar

```
npm install
npm start                # http://localhost:4200
npm run build:homolog
npm run build:prod
```

API consumida: `indisponibilidade-admin-api` (configurar `apiUrl` em `src/environments/`).
