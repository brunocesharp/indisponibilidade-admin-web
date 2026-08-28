export const environment = {
  production: false,
  nome: 'homologacao',
  apiUrl: 'https://indisponibilidade-hml.tce.mg.gov.br/api',
  // TODO: confirmar a sigla real do sistema e a URL de redirecionamento junto ao time de SSO/AD.
  sistema: 'PRT_SRV',
  redirectUrl: 'https://indisponibilidade-hml.tce.mg.gov.br',
  routerError: 'acesso-negado',
  routerSuccess: {
    private: 'home',
    public: 'home',
  },
};
