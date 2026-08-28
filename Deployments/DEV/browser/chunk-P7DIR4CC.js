import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵtext
} from "./chunk-JVOA5E6E.js";

// src/app/acesso-negado/acesso-negado.component.ts
var AcessoNegadoComponent = class _AcessoNegadoComponent {
  static \u0275fac = function AcessoNegadoComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AcessoNegadoComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AcessoNegadoComponent, selectors: [["app-acesso-negado"]], decls: 5, vars: 0, consts: [[1, "flex", "flex-col", "items-center", "gap-2", "py-16"], [1, "text-2xl", "font-semibold"]], template: function AcessoNegadoComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "section", 0)(1, "h1", 1);
      \u0275\u0275text(2, "Acesso negado");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(3, "p");
      \u0275\u0275text(4, "Voc\xEA n\xE3o possui o perfil necess\xE1rio (PRT_SRV_ADMINISTRADORES) para acessar este portal.");
      \u0275\u0275domElementEnd()();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AcessoNegadoComponent, [{
    type: Component,
    args: [{ selector: "app-acesso-negado", standalone: true, template: '<section class="flex flex-col items-center gap-2 py-16">\r\n  <h1 class="text-2xl font-semibold">Acesso negado</h1>\r\n  <p>Voc\xEA n\xE3o possui o perfil necess\xE1rio (PRT_SRV_ADMINISTRADORES) para acessar este portal.</p>\r\n</section>\r\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AcessoNegadoComponent, { className: "AcessoNegadoComponent", filePath: "src/app/acesso-negado/acesso-negado.component.ts", lineNumber: 8 });
})();
export {
  AcessoNegadoComponent
};
//# sourceMappingURL=chunk-P7DIR4CC.js.map
