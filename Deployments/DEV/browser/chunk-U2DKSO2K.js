import {
  CommonModule,
  NgForOf,
  Router,
  TCE_PROVIDER_ENVIRONMENT,
  TceAuthenticationService,
  TceConstantesAutenticacao,
  TceProxyLoggerService,
  decodeJwt
} from "./chunk-IURYZYHD.js";
import {
  Component,
  ViewEncapsulation,
  inject,
  setClassMetadata,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2
} from "./chunk-JVOA5E6E.js";

// node_modules/@tce/tce-proxy/fesm2022/tce-tce-proxy-tce-orgao.component-BQzbnHry.mjs
function TceOrgaoComponent_Conditional_23_tr_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 24);
    \u0275\u0275listener("click", function TceOrgaoComponent_Conditional_23_tr_13_Template_tr_click_0_listener() {
      const orgao_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.selecionar(orgao_r3.sigla));
    });
    \u0275\u0275elementStart(1, "td");
    \u0275\u0275element(2, "span", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const orgao_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r3.orgaoSelecionado && ctx_r3.orgaoSelecionado.sigla === orgao_r3.sigla);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("checked", ctx_r3.orgaoSelecionado && ctx_r3.orgaoSelecionado.sigla === orgao_r3.sigla);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(orgao_r3.cnpj);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(orgao_r3.nome);
  }
}
function TceOrgaoComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 14)(2, "h1", 15);
    \u0275\u0275text(3, "Selecione um \xF3rg\xE3o para autenticar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "table", 16)(5, "thead")(6, "tr");
    \u0275\u0275element(7, "th");
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "CNPJ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Nome");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "tbody");
    \u0275\u0275template(13, TceOrgaoComponent_Conditional_23_tr_13_Template, 7, 6, "tr", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 18)(15, "button", 19);
    \u0275\u0275listener("click", function TceOrgaoComponent_Conditional_23_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.previousPage());
    });
    \u0275\u0275text(16, " \u2039 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 20);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 19);
    \u0275\u0275listener("click", function TceOrgaoComponent_Conditional_23_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.nextPage());
    });
    \u0275\u0275text(20, " \u203A ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 21)(22, "button", 22);
    \u0275\u0275listener("click", function TceOrgaoComponent_Conditional_23_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.cancelar());
    });
    \u0275\u0275text(23, "Cancelar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "button", 23);
    \u0275\u0275listener("click", function TceOrgaoComponent_Conditional_23_Template_button_click_24_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.continuar());
    });
    \u0275\u0275text(25, " Continuar ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(13);
    \u0275\u0275property("ngForOf", ctx_r3.paginatedOrgaos);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r3.currentPage === 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("P\xE1gina ", ctx_r3.currentPage, " de ", ctx_r3.totalPages);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.currentPage === ctx_r3.totalPages);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", !ctx_r3.orgaoSelecionado);
  }
}
var TceOrgaoComponent = class _TceOrgaoComponent {
  router = inject(Router);
  tceAuthenticationService = inject(TceAuthenticationService);
  logger = inject(TceProxyLoggerService);
  environment = inject(TCE_PROVIDER_ENVIRONMENT);
  tokenAutenticacaoOrgaos = null;
  listagemOrgaos = [];
  orgaoSelecionado = null;
  currentPage = 1;
  pageSize = 5;
  get totalPages() {
    return Math.ceil(this.listagemOrgaos.length / this.pageSize) || 1;
  }
  get paginatedOrgaos() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.listagemOrgaos.slice(start, start + this.pageSize);
  }
  goToPage(page) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }
  previousPage() {
    this.goToPage(this.currentPage - 1);
  }
  nextPage() {
    this.goToPage(this.currentPage + 1);
  }
  ngOnInit() {
    this.verificarTokenAutenticacao();
  }
  verificarTokenAutenticacao() {
    try {
      if (!this.tceAuthenticationService.tceAutenticacaoResponseSSO) {
        this.tceAuthenticationService.redirecionarFalhaAutenticacao();
        return;
      }
      this.tokenAutenticacaoOrgaos = decodeJwt(this.tceAuthenticationService.tceAutenticacaoResponseSSO.token);
      if (!this.tokenAutenticacaoOrgaos || !this.tokenAutenticacaoOrgaos.tokenPermissao || !this.tokenAutenticacaoOrgaos.orgaos) {
        this.logger.error("Token de autentica\xE7\xE3o n\xE3o possui orgaos vinculados para sele\xE7\xE3o e/ou n\xE3o possui token de permiss\xE3o.");
        throw this.tokenAutenticacaoOrgaos;
      }
      this.listagemOrgaos = JSON.parse(this.tokenAutenticacaoOrgaos.orgaos);
    } catch (error) {
      this.logger.error("Erro", error);
      this.tceAuthenticationService.tceAutenticacaoResponseSSO.requerOrgao = false;
      this.tceAuthenticationService.tceAutenticacaoResponseSSO.error = {
        statusCode: "",
        description: "Ocorreu um erro ao autenticar com orgao vinculado, tente novamente em alguns instantes.",
        traceId: "TCE_ORGAO_ERROR"
      };
      this.tceAuthenticationService.redirecionarFalhaAutenticacao();
    }
  }
  selecionar(sigla) {
    this.orgaoSelecionado = this.orgaoSelecionado?.sigla === sigla ? null : this.listagemOrgaos.find((o) => o.sigla === sigla) || null;
  }
  cancelar() {
    localStorage.clear();
    this.router.navigate(["/"]);
  }
  continuar() {
    if (!this.orgaoSelecionado) {
      return;
    }
    this.tceAuthenticationService.tceAutenticacaoResponseSSO.error = void 0;
    this.tceAuthenticationService.tceAutenticacaoResponseSSO.orgaoSelecionado = this.orgaoSelecionado;
    this.tceAuthenticationService.tceAutenticacaoResponseSSO.token = this.tokenAutenticacaoOrgaos?.tokenPermissao || "";
    const base64AutenticarComOrgao = this.tceAuthenticationService.codificar(this.tceAuthenticationService.tceAutenticacaoResponseSSO);
    this.router.navigate([TceConstantesAutenticacao.authentication, base64AutenticarComOrgao]);
  }
  static \u0275fac = function TceOrgaoComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TceOrgaoComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _TceOrgaoComponent,
    selectors: [["tce-orgao"]],
    decls: 24,
    vars: 1,
    consts: [[1, "landing"], [1, "landing-mask"], [1, "mask-video"], [1, "mask-image"], [1, "landing-decoration"], [1, "decoration-content"], [1, "decoration-item"], [1, "decoration-label"], ["href", "https://www.tce.mg.gov.br/noticia/Detalhe/1111625498", "target", "_blank", 1, "decoration-link"], ["href", "https://ouvidoria.tce.mg.gov.br/", "target", "_blank", 1, "decoration-link"], ["href", "https://www.tce.mg.gov.br/fale_tce/", "target", "_blank", 1, "decoration-link"], ["href", "https://www.tce.mg.gov.br", "target", "_blank", 1, "decoration-logo"], ["src", "https://www.tce.mg.gov.br/Content/images/logo-tcemg.png", "alt", "TCE-MG"], [1, "landing-info"], [1, "orgao-box"], [1, "orgao-title"], [1, "orgao-table"], [3, "selected", "click", 4, "ngFor", "ngForOf"], [1, "pagination"], ["type", "button", 1, "btn-pagination", 3, "click", "disabled"], [1, "pagination-info"], [1, "orgao-actions"], ["type", "button", 1, "btn", "btn-cancel", 3, "click"], ["type", "button", 1, "btn", "btn-continue", 3, "click", "disabled"], [3, "click"], [1, "radio"]],
    template: function TceOrgaoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275element(2, "div", 2)(3, "div", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275element(4, "div", 4);
        \u0275\u0275elementStart(5, "div", 5)(6, "div", 6)(7, "span", 7);
        \u0275\u0275text(8, "Seguran\xE7a");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "a", 8);
        \u0275\u0275text(10, "POL\xCDTICA DE PRIVACIDADE");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 6)(12, "span", 7);
        \u0275\u0275text(13, "Cr\xEDticas ou sugest\xF5es");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "a", 9);
        \u0275\u0275text(15, "OUVIDORIA TCE");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "div", 6)(17, "span", 7);
        \u0275\u0275text(18, "Atendimento ao usu\xE1rio");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "a", 10);
        \u0275\u0275text(20, "FALE COM O TCE");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(21, "a", 11);
        \u0275\u0275element(22, "img", 12);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(23, TceOrgaoComponent_Conditional_23_Template, 26, 6, "div", 13);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(23);
        \u0275\u0275conditional(ctx.listagemOrgaos.length !== 0 ? 23 : -1);
      }
    },
    dependencies: [CommonModule, NgForOf],
    styles: ['@import"https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Titillium+Web:wght@700;900&display=swap";tce-orgao a,tce-orgao h1,tce-orgao h2,tce-orgao h3,tce-orgao h4,tce-orgao h5,tce-orgao h6,tce-orgao p{color:#3e3f5e;font-family:Rajdhani,sans-serif;line-height:1em;margin:0}tce-orgao .landing{width:100%;height:100%;background:url(https://www.tce.mg.gov.br/rodapePadrao/vere/bg.jpg) no-repeat 0;background-size:cover;position:fixed;top:0;left:0}tce-orgao .landing .landing-decoration{width:993px;height:140%;border-radius:50%;background:#fff url(https://www.tce.mg.gov.br/rodapePadrao/vere/dot.png) repeat 0 0;position:absolute;top:-20%;right:-388px;pointer-events:none}tce-orgao .decoration-content{position:fixed;bottom:60px;right:40px;display:grid;grid-template-columns:max-content max-content;gap:20px 32px;align-items:center;z-index:6;pointer-events:auto}tce-orgao .decoration-item{display:flex;flex-direction:column;gap:4px}tce-orgao .decoration-label{font-family:Rajdhani,sans-serif;font-size:14px;font-weight:600;color:#3e3f5e;letter-spacing:.3px}tce-orgao .decoration-link{font-family:Rajdhani,sans-serif;font-size:16px;font-weight:700;color:#1d49a6;text-decoration:none;letter-spacing:.5px;transition:opacity .2s}tce-orgao .decoration-link:hover{opacity:.75}tce-orgao .decoration-logo img{width:160px;height:auto}tce-orgao .landing-mask{position:absolute;top:0;left:0;width:100%;height:100%;overflow:hidden;background-color:#b9f9ff;z-index:0}tce-orgao .mask-video{position:absolute;top:0;left:0;width:100%;height:100%;background:#1d49a6;background:linear-gradient(90deg,#002451eb 38%,#080c1a3d);z-index:2;opacity:1}tce-orgao .mask-image{position:fixed;top:0;left:0;width:100%;height:100%;background:url(https://www.tce.mg.gov.br/rodapePadrao/vere/sala.jpg) no-repeat 0;background-size:cover;background-position:center center;z-index:1;mix-blend-mode:multiply;opacity:1}tce-orgao .landing-info{width:800px;position:absolute;top:calc(50% - 240px);left:320px;z-index:5}tce-orgao .orgao-box{animation:aguarde-enter .6s cubic-bezier(.22,.68,0,1.2) both;will-change:transform}tce-orgao .orgao-title{font-family:Titillium Web,sans-serif;font-size:24px;font-weight:700;color:#fff;margin-bottom:24px;text-transform:uppercase;letter-spacing:1px}tce-orgao .orgao-table{width:100%;border-collapse:collapse;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 2px 12px #00000026}tce-orgao .orgao-table th{text-align:center;padding:12px 16px;background:#f5f6fa;color:#3e3f5e;font-weight:600;font-size:14px;text-transform:uppercase;letter-spacing:.5px}tce-orgao .orgao-table td{text-align:center;padding:12px 16px;border-top:1px solid #eee;font-size:15px;color:#3e3f5e}tce-orgao .orgao-table tr{cursor:pointer;transition:background .15s}tce-orgao .orgao-table tr:hover{background:#f0f4ff}tce-orgao .orgao-table tr.selected{background:#e8edfe}tce-orgao .radio{display:inline-block;width:18px;height:18px;border-radius:50%;border:2px solid #c4cad3;position:relative;transition:border-color .15s}tce-orgao .radio:after{content:"";position:absolute;top:3px;left:3px;width:8px;height:8px;border-radius:50%;background:transparent;transition:background .15s}tce-orgao .radio.checked{border-color:#1d49a6}tce-orgao .radio.checked:after{background:#1d49a6}tce-orgao .orgao-empty{color:#ffffffbf;font-size:16px;margin:24px 0;text-align:center}tce-orgao .pagination{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:16px}tce-orgao .pagination-info{font-family:Rajdhani,sans-serif;font-size:14px;color:#fff}tce-orgao .btn-pagination{background:#ffffff26;color:#fff;border:1px solid rgba(255,255,255,.3);border-radius:4px;padding:4px 12px;font-size:18px;cursor:pointer;line-height:1;transition:background .15s}tce-orgao .btn-pagination:disabled{opacity:.3;cursor:default}tce-orgao .btn-pagination:hover:not(:disabled){background:#ffffff4d}tce-orgao .orgao-actions{display:flex;gap:16px;margin-top:28px}tce-orgao .btn{padding:10px 32px;border-radius:6px;font-family:Rajdhani,sans-serif;font-size:16px;font-weight:600;cursor:pointer;border:none;transition:opacity .15s}tce-orgao .btn:disabled{opacity:.4;cursor:default}tce-orgao .btn-cancel{background:#e0e0e0;color:#555}tce-orgao .btn-cancel:hover:not(:disabled){background:#ccc}tce-orgao .btn-continue{background:#1d49a6;color:#fff}tce-orgao .btn-continue:hover:not(:disabled){opacity:.85}@keyframes aguarde-enter{0%{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}@media (width <= 1600px){tce-orgao .landing-info{left:320px}tce-orgao .landing-decoration{width:700px;right:-250px}tce-orgao .decoration-content{bottom:40px;right:30px;gap:16px 24px}tce-orgao .decoration-logo img{width:130px}}@media (width <= 1366px){tce-orgao .landing-decoration{display:none}tce-orgao .decoration-content{position:fixed;bottom:30px;left:50%;transform:translate(-50%);display:flex;flex-wrap:nowrap;justify-content:center;align-items:center;gap:24px;z-index:6;pointer-events:auto;white-space:nowrap}tce-orgao .decoration-content .decoration-label{color:#fff}tce-orgao .decoration-content .decoration-link{color:#fff}tce-orgao .decoration-content .decoration-logo{flex-shrink:0;display:flex;align-items:center}tce-orgao .decoration-content .decoration-logo img{width:100px}tce-orgao .landing-info{width:700px;left:50%;transform:translate(-50%);text-align:center}tce-orgao .orgao-box{text-align:left}tce-orgao .orgao-title{font-size:22px;text-align:center}tce-orgao .orgao-actions{justify-content:center}}@media (width <= 1024px){tce-orgao .landing-info{width:650px;left:50%;transform:translate(-50%);top:calc(50% - 220px);text-align:center}tce-orgao .orgao-box{text-align:left}tce-orgao .orgao-title{text-align:center}tce-orgao .orgao-actions{justify-content:center}tce-orgao .landing-decoration{display:none}tce-orgao .decoration-content{position:fixed;bottom:24px;left:50%;transform:translate(-50%);display:flex;flex-wrap:nowrap;justify-content:center;align-items:center;gap:16px;z-index:6;pointer-events:auto;white-space:nowrap}tce-orgao .decoration-content .decoration-label{color:#fff}tce-orgao .decoration-content .decoration-link{color:#fff;font-size:13px}tce-orgao .decoration-content .decoration-logo{flex-shrink:0;display:flex;align-items:center}tce-orgao .decoration-content .decoration-logo img{width:90px}}@media (width <= 768px){tce-orgao .landing-info{width:92%;top:calc(50% - 180px)}tce-orgao .orgao-title{font-size:20px}tce-orgao .landing-decoration{display:none}tce-orgao .decoration-content{position:fixed;bottom:16px;left:50%;transform:translate(-50%);display:flex;flex-wrap:nowrap;justify-content:center;align-items:center;gap:12px;white-space:nowrap;z-index:6;pointer-events:auto}tce-orgao .decoration-content .decoration-label{color:#fff;font-size:12px}tce-orgao .decoration-content .decoration-link{color:#fff;font-size:12px}tce-orgao .decoration-content .decoration-logo{flex-shrink:0;display:flex;align-items:center}tce-orgao .decoration-content .decoration-logo img{width:70px}}@media (width <= 480px){tce-orgao .landing-info{width:96%;top:calc(50% - 160px)}tce-orgao .orgao-title{font-size:18px}tce-orgao .landing-decoration{display:none}tce-orgao .decoration-content{position:fixed;bottom:12px;left:50%;transform:translate(-50%);display:flex;flex-wrap:nowrap;justify-content:center;align-items:center;gap:8px;z-index:6;pointer-events:auto;white-space:nowrap}tce-orgao .decoration-content .decoration-label{color:#fff;font-size:10px;display:none}tce-orgao .decoration-content .decoration-link{color:#fff;font-size:11px}tce-orgao .decoration-content .decoration-logo{flex-shrink:0;display:flex;align-items:center}tce-orgao .decoration-content .decoration-logo img{width:50px}}\n'],
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TceOrgaoComponent, [{
    type: Component,
    args: [{
      selector: "tce-orgao",
      encapsulation: ViewEncapsulation.None,
      standalone: true,
      imports: [CommonModule],
      template: '<div class="landing">\n  <div class="landing-mask">\n    <div class="mask-video"></div>\n    <div class="mask-image"></div>\n  </div>\n  <div class="landing-decoration"></div>\n  <div class="decoration-content">\n    <div class="decoration-item">\n      <span class="decoration-label">Seguran\xE7a</span>\n      <a href="https://www.tce.mg.gov.br/noticia/Detalhe/1111625498" target="_blank" class="decoration-link"\n        >POL\xCDTICA DE PRIVACIDADE</a\n      >\n    </div>\n    <div class="decoration-item">\n      <span class="decoration-label">Cr\xEDticas ou sugest\xF5es</span>\n      <a href="https://ouvidoria.tce.mg.gov.br/" target="_blank" class="decoration-link">OUVIDORIA TCE</a>\n    </div>\n    <div class="decoration-item">\n      <span class="decoration-label">Atendimento ao usu\xE1rio</span>\n      <a href="https://www.tce.mg.gov.br/fale_tce/" target="_blank" class="decoration-link">FALE COM O TCE</a>\n    </div>\n    <a href="https://www.tce.mg.gov.br" target="_blank" class="decoration-logo">\n      <img src="https://www.tce.mg.gov.br/Content/images/logo-tcemg.png" alt="TCE-MG" />\n    </a>\n  </div>\n  @if (this.listagemOrgaos.length !== 0) {\n    <div class="landing-info">\n      <div class="orgao-box">\n        <h1 class="orgao-title">Selecione um \xF3rg\xE3o para autenticar</h1>\n\n        <table class="orgao-table">\n          <thead>\n            <tr>\n              <th></th>\n              <th>CNPJ</th>\n              <th>Nome</th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr\n              *ngFor="let orgao of paginatedOrgaos"\n              [class.selected]="orgaoSelecionado && orgaoSelecionado.sigla === orgao.sigla"\n              (click)="selecionar(orgao.sigla)"\n            >\n              <td>\n                <span class="radio" [class.checked]="orgaoSelecionado && orgaoSelecionado.sigla === orgao.sigla"></span>\n              </td>\n              <td>{{ orgao.cnpj }}</td>\n              <td>{{ orgao.nome }}</td>\n            </tr>\n          </tbody>\n        </table>\n\n        <div class="pagination">\n          <button type="button" class="btn-pagination" [disabled]="currentPage === 1" (click)="previousPage()">\n            \u2039\n          </button>\n          <span class="pagination-info">P\xE1gina {{ currentPage }} de {{ totalPages }}</span>\n          <button type="button" class="btn-pagination" [disabled]="currentPage === totalPages" (click)="nextPage()">\n            \u203A\n          </button>\n        </div>\n\n        <div class="orgao-actions">\n          <button type="button" class="btn btn-cancel" (click)="cancelar()">Cancelar</button>\n          <button type="button" class="btn btn-continue" [disabled]="!orgaoSelecionado" (click)="continuar()">\n            Continuar\n          </button>\n        </div>\n      </div>\n    </div>\n  }\n</div>\n',
      styles: ['@import"https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Titillium+Web:wght@700;900&display=swap";tce-orgao a,tce-orgao h1,tce-orgao h2,tce-orgao h3,tce-orgao h4,tce-orgao h5,tce-orgao h6,tce-orgao p{color:#3e3f5e;font-family:Rajdhani,sans-serif;line-height:1em;margin:0}tce-orgao .landing{width:100%;height:100%;background:url(https://www.tce.mg.gov.br/rodapePadrao/vere/bg.jpg) no-repeat 0;background-size:cover;position:fixed;top:0;left:0}tce-orgao .landing .landing-decoration{width:993px;height:140%;border-radius:50%;background:#fff url(https://www.tce.mg.gov.br/rodapePadrao/vere/dot.png) repeat 0 0;position:absolute;top:-20%;right:-388px;pointer-events:none}tce-orgao .decoration-content{position:fixed;bottom:60px;right:40px;display:grid;grid-template-columns:max-content max-content;gap:20px 32px;align-items:center;z-index:6;pointer-events:auto}tce-orgao .decoration-item{display:flex;flex-direction:column;gap:4px}tce-orgao .decoration-label{font-family:Rajdhani,sans-serif;font-size:14px;font-weight:600;color:#3e3f5e;letter-spacing:.3px}tce-orgao .decoration-link{font-family:Rajdhani,sans-serif;font-size:16px;font-weight:700;color:#1d49a6;text-decoration:none;letter-spacing:.5px;transition:opacity .2s}tce-orgao .decoration-link:hover{opacity:.75}tce-orgao .decoration-logo img{width:160px;height:auto}tce-orgao .landing-mask{position:absolute;top:0;left:0;width:100%;height:100%;overflow:hidden;background-color:#b9f9ff;z-index:0}tce-orgao .mask-video{position:absolute;top:0;left:0;width:100%;height:100%;background:#1d49a6;background:linear-gradient(90deg,#002451eb 38%,#080c1a3d);z-index:2;opacity:1}tce-orgao .mask-image{position:fixed;top:0;left:0;width:100%;height:100%;background:url(https://www.tce.mg.gov.br/rodapePadrao/vere/sala.jpg) no-repeat 0;background-size:cover;background-position:center center;z-index:1;mix-blend-mode:multiply;opacity:1}tce-orgao .landing-info{width:800px;position:absolute;top:calc(50% - 240px);left:320px;z-index:5}tce-orgao .orgao-box{animation:aguarde-enter .6s cubic-bezier(.22,.68,0,1.2) both;will-change:transform}tce-orgao .orgao-title{font-family:Titillium Web,sans-serif;font-size:24px;font-weight:700;color:#fff;margin-bottom:24px;text-transform:uppercase;letter-spacing:1px}tce-orgao .orgao-table{width:100%;border-collapse:collapse;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 2px 12px #00000026}tce-orgao .orgao-table th{text-align:center;padding:12px 16px;background:#f5f6fa;color:#3e3f5e;font-weight:600;font-size:14px;text-transform:uppercase;letter-spacing:.5px}tce-orgao .orgao-table td{text-align:center;padding:12px 16px;border-top:1px solid #eee;font-size:15px;color:#3e3f5e}tce-orgao .orgao-table tr{cursor:pointer;transition:background .15s}tce-orgao .orgao-table tr:hover{background:#f0f4ff}tce-orgao .orgao-table tr.selected{background:#e8edfe}tce-orgao .radio{display:inline-block;width:18px;height:18px;border-radius:50%;border:2px solid #c4cad3;position:relative;transition:border-color .15s}tce-orgao .radio:after{content:"";position:absolute;top:3px;left:3px;width:8px;height:8px;border-radius:50%;background:transparent;transition:background .15s}tce-orgao .radio.checked{border-color:#1d49a6}tce-orgao .radio.checked:after{background:#1d49a6}tce-orgao .orgao-empty{color:#ffffffbf;font-size:16px;margin:24px 0;text-align:center}tce-orgao .pagination{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:16px}tce-orgao .pagination-info{font-family:Rajdhani,sans-serif;font-size:14px;color:#fff}tce-orgao .btn-pagination{background:#ffffff26;color:#fff;border:1px solid rgba(255,255,255,.3);border-radius:4px;padding:4px 12px;font-size:18px;cursor:pointer;line-height:1;transition:background .15s}tce-orgao .btn-pagination:disabled{opacity:.3;cursor:default}tce-orgao .btn-pagination:hover:not(:disabled){background:#ffffff4d}tce-orgao .orgao-actions{display:flex;gap:16px;margin-top:28px}tce-orgao .btn{padding:10px 32px;border-radius:6px;font-family:Rajdhani,sans-serif;font-size:16px;font-weight:600;cursor:pointer;border:none;transition:opacity .15s}tce-orgao .btn:disabled{opacity:.4;cursor:default}tce-orgao .btn-cancel{background:#e0e0e0;color:#555}tce-orgao .btn-cancel:hover:not(:disabled){background:#ccc}tce-orgao .btn-continue{background:#1d49a6;color:#fff}tce-orgao .btn-continue:hover:not(:disabled){opacity:.85}@keyframes aguarde-enter{0%{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}@media (width <= 1600px){tce-orgao .landing-info{left:320px}tce-orgao .landing-decoration{width:700px;right:-250px}tce-orgao .decoration-content{bottom:40px;right:30px;gap:16px 24px}tce-orgao .decoration-logo img{width:130px}}@media (width <= 1366px){tce-orgao .landing-decoration{display:none}tce-orgao .decoration-content{position:fixed;bottom:30px;left:50%;transform:translate(-50%);display:flex;flex-wrap:nowrap;justify-content:center;align-items:center;gap:24px;z-index:6;pointer-events:auto;white-space:nowrap}tce-orgao .decoration-content .decoration-label{color:#fff}tce-orgao .decoration-content .decoration-link{color:#fff}tce-orgao .decoration-content .decoration-logo{flex-shrink:0;display:flex;align-items:center}tce-orgao .decoration-content .decoration-logo img{width:100px}tce-orgao .landing-info{width:700px;left:50%;transform:translate(-50%);text-align:center}tce-orgao .orgao-box{text-align:left}tce-orgao .orgao-title{font-size:22px;text-align:center}tce-orgao .orgao-actions{justify-content:center}}@media (width <= 1024px){tce-orgao .landing-info{width:650px;left:50%;transform:translate(-50%);top:calc(50% - 220px);text-align:center}tce-orgao .orgao-box{text-align:left}tce-orgao .orgao-title{text-align:center}tce-orgao .orgao-actions{justify-content:center}tce-orgao .landing-decoration{display:none}tce-orgao .decoration-content{position:fixed;bottom:24px;left:50%;transform:translate(-50%);display:flex;flex-wrap:nowrap;justify-content:center;align-items:center;gap:16px;z-index:6;pointer-events:auto;white-space:nowrap}tce-orgao .decoration-content .decoration-label{color:#fff}tce-orgao .decoration-content .decoration-link{color:#fff;font-size:13px}tce-orgao .decoration-content .decoration-logo{flex-shrink:0;display:flex;align-items:center}tce-orgao .decoration-content .decoration-logo img{width:90px}}@media (width <= 768px){tce-orgao .landing-info{width:92%;top:calc(50% - 180px)}tce-orgao .orgao-title{font-size:20px}tce-orgao .landing-decoration{display:none}tce-orgao .decoration-content{position:fixed;bottom:16px;left:50%;transform:translate(-50%);display:flex;flex-wrap:nowrap;justify-content:center;align-items:center;gap:12px;white-space:nowrap;z-index:6;pointer-events:auto}tce-orgao .decoration-content .decoration-label{color:#fff;font-size:12px}tce-orgao .decoration-content .decoration-link{color:#fff;font-size:12px}tce-orgao .decoration-content .decoration-logo{flex-shrink:0;display:flex;align-items:center}tce-orgao .decoration-content .decoration-logo img{width:70px}}@media (width <= 480px){tce-orgao .landing-info{width:96%;top:calc(50% - 160px)}tce-orgao .orgao-title{font-size:18px}tce-orgao .landing-decoration{display:none}tce-orgao .decoration-content{position:fixed;bottom:12px;left:50%;transform:translate(-50%);display:flex;flex-wrap:nowrap;justify-content:center;align-items:center;gap:8px;z-index:6;pointer-events:auto;white-space:nowrap}tce-orgao .decoration-content .decoration-label{color:#fff;font-size:10px;display:none}tce-orgao .decoration-content .decoration-link{color:#fff;font-size:11px}tce-orgao .decoration-content .decoration-logo{flex-shrink:0;display:flex;align-items:center}tce-orgao .decoration-content .decoration-logo img{width:50px}}\n']
    }]
  }], null, null);
})();
export {
  TceOrgaoComponent
};
//# sourceMappingURL=chunk-U2DKSO2K.js.map
