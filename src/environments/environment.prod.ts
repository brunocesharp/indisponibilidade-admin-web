export const environment = {
  production: true,
  nome: 'producao',
  apiUrl: 'https://indisponibilidade.tce.mg.gov.br/api',
  // TODO: confirmar a sigla real do sistema e a URL de redirecionamento junto ao time de SSO/AD.
  sistema: 'PRT_SRV',
  redirectUrl: 'https://indisponibilidade.tce.mg.gov.br',
  routerError: 'acesso-negado',
  routerSuccess: {
    private: 'home',
    public: 'home',
  },
};
