# ── Dockerfile do Portal Administrativo (indisponibilidade-admin-web) ────────
# Build Angular 20 (application builder → dist/portal-administrativo/browser) + Nginx.
# ARG BUILD_CONFIG seleciona a configuração (homologacao | producao).
# Requer acesso ao registry privado @tce/* — forneça um .npmrc via build secret/COPY.

ARG BUILD_CONFIG=producao

FROM node:20-alpine AS build
ARG BUILD_CONFIG
WORKDIR /app
COPY package*.json ./
# Copie um .npmrc apontando para o registry privado do TCE, se necessário para @tce/*.
COPY .npmrc* ./
RUN npm ci
COPY . .
RUN npm run build -- --configuration ${BUILD_CONFIG}

FROM nginx:alpine AS final
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/portal-administrativo/browser /usr/share/nginx/html
EXPOSE 80
