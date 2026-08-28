import "./chunk-VG7NFHTU.js";
import {
  TceAutenticacaoService,
  TceMetodoAutenticacao,
  TceTipoAutenticacao
} from "./chunk-IURYZYHD.js";
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵtext
} from "./chunk-JVOA5E6E.js";

// src/app/login/login.component.ts
var LoginComponent = class _LoginComponent {
  tceAutenticacaoService = inject(TceAutenticacaoService);
  solicitarLoginInternoAD() {
    this.tceAutenticacaoService.solicitar({ tipo: TceTipoAutenticacao.INTERNO, metodo: TceMetodoAutenticacao.PAGINA });
  }
  static \u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 28, vars: 0, consts: [[1, "flex", "min-h-screen", "w-full", "bg-white"], [1, "relative", "flex", "w-full", "flex-col", "px-8", "pt-16", "pb-12", "md:w-1/2", "lg:px-24"], [1, "mb-12", "flex", "items-center", "gap-4"], [1, "text-2xl", "font-bold", "tracking-wide", "text-slate-800"], [1, "text-[#c2255c]"], [1, "h-8", "w-px", "bg-slate-300"], [1, "leading-tight"], [1, "text-xl", "font-bold", "text-slate-800"], [1, "text-[10px]", "uppercase", "tracking-wide", "text-slate-500"], [1, "max-w-sm", "rounded-xl", "border", "border-slate-200", "bg-white", "p-8", "shadow-sm"], [1, "mb-4", "text-lg", "font-bold", "uppercase", "text-slate-800"], [1, "mb-6", "text-sm", "text-slate-600"], ["type", "button", 1, "w-full", "rounded-md", "bg-[#1b2a5e]", "px-4", "py-3", "text-sm", "font-medium", "text-white", "transition", "hover:bg-[#142049]", "focus:outline-none", "focus:ring-2", "focus:ring-[#1b2a5e]", "focus:ring-offset-2", 3, "click"], [1, "relative", "hidden", "overflow-hidden", "md:block", "md:w-1/2"], [1, "absolute", "inset-0", "bg-gradient-to-br", "from-[#a3195b]", "via-[#7d1a52]", "to-[#4a1436]"], [1, "relative", "flex", "h-full", "flex-col", "justify-end", "p-12", "text-white"], [1, "max-w-md", "text-sm", "font-medium", "leading-relaxed"]], template: function LoginComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
      \u0275\u0275text(4, " TCE");
      \u0275\u0275domElementStart(5, "span", 4);
      \u0275\u0275text(6, "MG");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElement(7, "span", 5);
      \u0275\u0275domElementStart(8, "div", 6)(9, "div", 7);
      \u0275\u0275text(10, "e");
      \u0275\u0275domElementStart(11, "span", 4);
      \u0275\u0275text(12, "\xB7");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(13, "tce");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(14, "div", 8);
      \u0275\u0275text(15, "Sistema de Acesso e Servi\xE7os TCEMG");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(16, "div", 9)(17, "h1", 10);
      \u0275\u0275text(18, "Acesso ao m\xF3dulo administrativo");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(19, "p", 11);
      \u0275\u0275text(20, " Para acessar o sistema, fa\xE7a login utilizando suas credenciais de rede (AD) vinculadas \xE0 sua conta institucional. ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(21, "button", 12);
      \u0275\u0275domListener("click", function LoginComponent_Template_button_click_21_listener() {
        return ctx.solicitarLoginInternoAD();
      });
      \u0275\u0275text(22, " Acessar com AD ");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(23, "div", 13);
      \u0275\u0275domElement(24, "div", 14);
      \u0275\u0275domElementStart(25, "div", 15)(26, "p", 16);
      \u0275\u0275text(27, " Sejam bem-vindos ao m\xF3dulo interno do novo e-TCE, que se torna tamb\xE9m um portal de servi\xE7os digitais para os usu\xE1rios internos, agregando servi\xE7os e sistemas de forma centralizada e com acesso \xFAnico, via login e senha. Neste primeiro momento, apenas alguns servi\xE7os est\xE3o dispon\xEDveis; outros ser\xE3o incorporados paulatinamente. ");
      \u0275\u0275domElementEnd()()()();
    }
  }, encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{ selector: "app-login", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: '<div class="flex min-h-screen w-full bg-white">\r\n  <div class="relative flex w-full flex-col px-8 pt-16 pb-12 md:w-1/2 lg:px-24">\r\n    <div class="mb-12 flex items-center gap-4">\r\n      <span class="text-2xl font-bold tracking-wide text-slate-800">\r\n        TCE<span class="text-[#c2255c]">MG</span>\r\n      </span>\r\n      <span class="h-8 w-px bg-slate-300"></span>\r\n      <div class="leading-tight">\r\n        <div class="text-xl font-bold text-slate-800">e<span class="text-[#c2255c]">\xB7</span>tce</div>\r\n        <div class="text-[10px] uppercase tracking-wide text-slate-500">Sistema de Acesso e Servi\xE7os TCEMG</div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class="max-w-sm rounded-xl border border-slate-200 bg-white p-8 shadow-sm">\r\n      <h1 class="mb-4 text-lg font-bold uppercase text-slate-800">Acesso ao m\xF3dulo administrativo</h1>\r\n      <p class="mb-6 text-sm text-slate-600">\r\n        Para acessar o sistema, fa\xE7a login utilizando suas credenciais de rede (AD) vinculadas \xE0 sua conta\r\n        institucional.\r\n      </p>\r\n      <button\r\n        type="button"\r\n        class="w-full rounded-md bg-[#1b2a5e] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#142049] focus:outline-none focus:ring-2 focus:ring-[#1b2a5e] focus:ring-offset-2"\r\n        (click)="solicitarLoginInternoAD()"\r\n      >\r\n        Acessar com AD\r\n      </button>\r\n    </div>\r\n  </div>\r\n\r\n  <div class="relative hidden overflow-hidden md:block md:w-1/2">\r\n    <div class="absolute inset-0 bg-gradient-to-br from-[#a3195b] via-[#7d1a52] to-[#4a1436]"></div>\r\n    <div class="relative flex h-full flex-col justify-end p-12 text-white">\r\n      <p class="max-w-md text-sm font-medium leading-relaxed">\r\n        Sejam bem-vindos ao m\xF3dulo interno do novo e-TCE, que se torna tamb\xE9m um portal de servi\xE7os digitais para os\r\n        usu\xE1rios internos, agregando servi\xE7os e sistemas de forma centralizada e com acesso \xFAnico, via login e\r\n        senha. Neste primeiro momento, apenas alguns servi\xE7os est\xE3o dispon\xEDveis; outros ser\xE3o incorporados\r\n        paulatinamente.\r\n      </p>\r\n    </div>\r\n  </div>\r\n</div>\r\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src/app/login/login.component.ts", lineNumber: 14 });
})();
export {
  LoginComponent
};
//# sourceMappingURL=chunk-PPZWXK5P.js.map
