export const environment = {
  production: false,
  nome: 'desenvolvimento',
  apiUrl: 'https://localhost:5001/api',
  // TODO: confirmar a sigla real do sistema junto ao time de SSO/AD.
  sistema: 'PRT_SRV',
  redirectUrl: 'http://localhost:4200',
  routerError: 'acesso-negado',
  routerSuccess: {
    private: 'home',
    public: 'home',
  },
};
