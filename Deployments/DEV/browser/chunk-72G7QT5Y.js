import {
  Button,
  ButtonModule
} from "./chunk-VRWV6BTG.js";
import {
  ActivatedRoute,
  CommonModule,
  RouterLink,
  RouterModule,
  TceAuthenticationService,
  TceProxyLoggerService
} from "./chunk-IURYZYHD.js";
import {
  Component,
  HostListener,
  ViewChild,
  ViewEncapsulation,
  inject,
  setClassMetadata,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵresolveWindow,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-JVOA5E6E.js";

// node_modules/@tce/tce-proxy/fesm2022/tce-tce-proxy-tce-erro.component-CX6ifkDs.mjs
var _c0 = ["alertaEl"];
var _c1 = ["videoEl"];
var _c2 = () => [""];
function TceErroComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorDetails.statusCode);
  }
}
function TceErroComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", ctx_r0.errorDetails.description, " ");
  }
}
function TceErroComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Ocorreu um erro durante o processo de autentica\xE7\xE3o. Tente novamente ou entre em contato com o suporte. ");
  }
}
function TceErroComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "span");
    \u0275\u0275text(2, "ID de Rastreamento:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 25);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.errorDetails.traceId);
  }
}
var TceErroComponent = class _TceErroComponent {
  activatedRoute = inject(ActivatedRoute);
  tceAuthenticationService = inject(TceAuthenticationService);
  logger = inject(TceProxyLoggerService);
  errorDetails = null;
  alertaEl;
  videoEl;
  animationFrameId = 0;
  playInterval;
  cx = 0;
  cy = 0;
  aCurX = 0;
  aCurY = 0;
  aTargetX = 0;
  aTargetY = 0;
  vCurX = 0;
  vCurY = 0;
  vTargetX = 0;
  vTargetY = 0;
  aStrength = 100;
  vStrength = 20;
  constructor() {
    this.updateCenter();
  }
  ngOnInit() {
    if (this.tceAuthenticationService.tceAutenticacaoResponseSSO) {
      try {
        this.errorDetails = this.tceAuthenticationService.tceAutenticacaoResponseSSO.error;
      } catch {
        this.logger.error("N\xE3o foi possivel obter o detalhes do erro (tceAutenticacaoResponseSSO), verifique a configura\xE7\xE3o do servi\xE7o de autentica\xE7\xE3o.", this.tceAuthenticationService.tceAutenticacaoResponseSSO);
        this.errorDetails = {
          statusCode: "",
          description: "Ocorreu um erro interno no sistema.",
          traceId: "TCE_AUTENTICACAO_RESPONSE_ATRIBUTO_ERROR_NAO_ENCONTRADO"
        };
      }
    } else {
      this.logger.error("N\xE3o foi possivel obter o objeto (tceAutenticacaoResponseSSO), verifique a configura\xE7\xE3o do servi\xE7o de autentica\xE7\xE3o.");
      this.errorDetails = {
        statusCode: "",
        description: "Par\xE2metros inv\xE1lidos, as refer\xEAncias da autentica\xE7\xE3o n\xE3o foram encontradas.",
        traceId: "TCE_AUTENTICACAO_RESPONSE_NAO_ENCONTRADO"
      };
    }
  }
  ngAfterViewInit() {
    const video = this.videoEl?.nativeElement;
    if (!video) return;
    video.muted = true;
    const tentarReproduzir = () => {
      video.play().then(() => {
        video.classList.add("playing");
        this.pararPolyfill();
      }).catch(() => {
        this.iniciarPolyfill(video);
      });
    };
    if (video.readyState >= 2) {
      tentarReproduzir();
    } else {
      video.addEventListener("canplay", tentarReproduzir, {
        once: true
      });
    }
    setTimeout(() => {
      const alerta = this.alertaEl?.nativeElement;
      if (alerta) {
        alerta.style.animation = "none";
      }
      this.startAnimation();
    }, 1150);
  }
  ngOnDestroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    this.pararPolyfill();
  }
  iniciarPolyfill(video) {
    const onInteraction = () => {
      video.play();
      this.pararPolyfill();
    };
    document.addEventListener("click", onInteraction, {
      once: true
    });
    document.addEventListener("touchstart", onInteraction, {
      once: true
    });
    document.addEventListener("keydown", onInteraction, {
      once: true
    });
    this.playInterval = setInterval(() => {
      if (video.paused) {
        video.play();
      } else {
        this.pararPolyfill();
      }
    }, 500);
  }
  pararPolyfill() {
    if (this.playInterval) {
      clearInterval(this.playInterval);
      this.playInterval = void 0;
    }
  }
  onMouseMove(e) {
    const dx = (e.clientX - this.cx) / this.cx;
    const dy = (e.clientY - this.cy) / this.cy;
    this.aTargetX = -dx * this.aStrength;
    this.aTargetY = -dy * this.aStrength;
    this.vTargetX = -dx * this.vStrength;
    this.vTargetY = -dy * this.vStrength;
  }
  onMouseLeave() {
    this.aTargetX = 0;
    this.aTargetY = 0;
    this.vTargetX = 0;
    this.vTargetY = 0;
  }
  onResize() {
    this.updateCenter();
  }
  updateCenter() {
    this.cx = window.innerWidth / 2;
    this.cy = window.innerHeight / 2;
  }
  startAnimation() {
    const alerta = this.alertaEl?.nativeElement;
    const video = this.videoEl?.nativeElement;
    const tick = () => {
      if (alerta) {
        this.aCurX = this.lerp(this.aCurX, this.aTargetX, 0.05);
        this.aCurY = this.lerp(this.aCurY, this.aTargetY, 0.05);
        alerta.style.transform = `translate(${this.aCurX.toFixed(2)}px, ${this.aCurY.toFixed(2)}px)`;
      }
      if (video) {
        this.vCurX = this.lerp(this.vCurX, this.vTargetX, 0.04);
        this.vCurY = this.lerp(this.vCurY, this.vTargetY, 0.04);
        video.style.transform = `scaleX(-1) translate(${this.vCurX.toFixed(2)}px, ${this.vCurY.toFixed(2)}px)`;
      }
      this.animationFrameId = requestAnimationFrame(tick);
    };
    tick();
  }
  lerp(a, b, t) {
    return a + (b - a) * t;
  }
  static \u0275fac = function TceErroComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TceErroComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _TceErroComponent,
    selectors: [["tce-erro"]],
    viewQuery: function TceErroComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7);
        \u0275\u0275viewQuery(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.alertaEl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.videoEl = _t.first);
      }
    },
    hostBindings: function TceErroComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("mousemove", function TceErroComponent_mousemove_HostBindingHandler($event) {
          return ctx.onMouseMove($event);
        }, \u0275\u0275resolveWindow)("mouseleave", function TceErroComponent_mouseleave_HostBindingHandler() {
          return ctx.onMouseLeave();
        }, \u0275\u0275resolveWindow)("resize", function TceErroComponent_resize_HostBindingHandler() {
          return ctx.onResize();
        }, \u0275\u0275resolveWindow);
      }
    },
    decls: 38,
    vars: 5,
    consts: [["videoEl", ""], ["alertaEl", ""], [1, "landing"], [1, "landing-mask"], [1, "mask-video"], [1, "mask-image"], ["loop", "", "playsinline", "", "preload", "auto", 1, "vere-video-erro"], ["src", "https://www.tce.mg.gov.br/rodapePadrao/vere/vere_erro.webm"], ["src", "https://www.tce.mg.gov.br/rodapePadrao/vere/alerta.png", "alt", "Alerta", 1, "alerta"], [1, "luz"], [1, "landing-decoration"], [1, "decoration-content"], [1, "decoration-item"], [1, "decoration-label"], ["href", "https://www.tce.mg.gov.br/noticia/Detalhe/1111625498", "target", "_blank", 1, "decoration-link"], ["href", "https://ouvidoria.tce.mg.gov.br/", "target", "_blank", 1, "decoration-link"], ["href", "https://www.tce.mg.gov.br/fale_tce/", "target", "_blank", 1, "decoration-link"], ["href", "https://www.tce.mg.gov.br", "target", "_blank", 1, "decoration-logo"], ["src", "https://www.tce.mg.gov.br/Content/images/logo-tcemg.png", "alt", "TCE-MG"], [1, "landing-info"], [1, "error-box"], [1, "error-code"], [1, "error-title"], [1, "error-info"], ["icon", "fi fi-rr-home", "label", "Voltar", "styleClass", "gradient-bg-button", 3, "routerLink"], [1, "trace-id"]],
    template: function TceErroComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "div", 3);
        \u0275\u0275element(2, "div", 4)(3, "div", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "video", 6, 0);
        \u0275\u0275element(6, "source", 7);
        \u0275\u0275text(7, " Seu navegador n\xE3o suporta a tag de v\xEDdeo. ");
        \u0275\u0275elementEnd();
        \u0275\u0275element(8, "img", 8, 1)(10, "div", 9);
        \u0275\u0275elementStart(11, "div", 10)(12, "div", 11)(13, "div", 12)(14, "span", 13);
        \u0275\u0275text(15, "Seguran\xE7a");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "a", 14);
        \u0275\u0275text(17, "POL\xCDTICA DE PRIVACIDADE");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "div", 12)(19, "span", 13);
        \u0275\u0275text(20, "Cr\xEDticas ou sugest\xF5es");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "a", 15);
        \u0275\u0275text(22, "OUVIDORIA TCE");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "div", 12)(24, "span", 13);
        \u0275\u0275text(25, "Atendimento ao usu\xE1rio");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "a", 16);
        \u0275\u0275text(27, "FALE COM O TCE");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(28, "a", 17);
        \u0275\u0275element(29, "img", 18);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(30, "div", 19)(31, "div", 20);
        \u0275\u0275conditionalCreate(32, TceErroComponent_Conditional_32_Template, 2, 1, "div", 21);
        \u0275\u0275elementStart(33, "div", 22);
        \u0275\u0275conditionalCreate(34, TceErroComponent_Conditional_34_Template, 1, 1)(35, TceErroComponent_Conditional_35_Template, 1, 0);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(36, TceErroComponent_Conditional_36_Template, 5, 1, "div", 23);
        \u0275\u0275element(37, "p-button", 24);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(32);
        \u0275\u0275conditional(ctx.errorDetails && ctx.errorDetails.statusCode ? 32 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.errorDetails && ctx.errorDetails.description ? 34 : 35);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.errorDetails && ctx.errorDetails.traceId ? 36 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(4, _c2));
      }
    },
    dependencies: [CommonModule, RouterModule, RouterLink, ButtonModule, Button],
    styles: ['@import"https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Titillium+Web:wght@700;900&display=swap";tce-erro{--error-accent: #ef4444}tce-erro a,tce-erro h1,tce-erro h2,tce-erro h3,tce-erro h4,tce-erro h5,tce-erro h6,tce-erro p{color:#3e3f5e;font-family:Rajdhani,sans-serif;line-height:1em;margin:0}tce-erro .landing{width:100%;height:100%;background:url(https://www.tce.mg.gov.br/rodapePadrao/vere/bg.jpg) no-repeat 0;background-size:cover;position:fixed;top:0;left:0}tce-erro .landing .landing-decoration{width:993px;height:140%;border-radius:50%;background:#fff url(https://www.tce.mg.gov.br/rodapePadrao/vere/dot.png) repeat 0 0;position:absolute;top:-20%;right:-388px;pointer-events:none}tce-erro .decoration-content{position:fixed;bottom:60px;right:40px;display:grid;grid-template-columns:max-content max-content;gap:20px 32px;align-items:center;z-index:6;pointer-events:auto}tce-erro .decoration-item{display:flex;flex-direction:column;gap:4px}tce-erro .decoration-label{font-family:Rajdhani,sans-serif;font-size:14px;font-weight:600;color:#3e3f5e;letter-spacing:.3px}tce-erro .decoration-link{font-family:Rajdhani,sans-serif;font-size:16px;font-weight:700;color:#1d49a6;text-decoration:none;letter-spacing:.5px;transition:opacity .2s}tce-erro .decoration-link:hover{opacity:.75}tce-erro .decoration-logo img{width:160px;height:auto}tce-erro .landing-mask{position:absolute;top:0;left:0;width:100%;height:100%;overflow:hidden;background-color:#b9f9ff;z-index:0}tce-erro .mask-video{position:absolute;top:0;left:0;width:100%;height:100%;background:#1d49a6;background:linear-gradient(90deg,#002451eb 38%,#080c1a3d);z-index:2;opacity:1}tce-erro .mask-image{position:fixed;top:0;left:0;width:100%;height:100%;background:url(https://www.tce.mg.gov.br/rodapePadrao/vere/sala.jpg) no-repeat 0;background-size:cover;background-position:center center;z-index:1;mix-blend-mode:multiply;opacity:1}tce-erro .landing-info{width:584px;position:absolute;top:calc(50% - 270px);left:391px;z-index:5}tce-erro .error-box{text-align:left;margin-top:28px;animation:error-enter .5s cubic-bezier(.22,.68,0,1.2) both;will-change:transform}tce-erro .error-code{font-family:Titillium Web,sans-serif;font-size:183px;font-weight:900;line-height:1;color:var(--error-accent);letter-spacing:2px;margin-bottom:8px;text-shadow:0 2px 24px rgba(0,0,0,.18)}tce-erro .error-title{font-family:Titillium Web,sans-serif;font-size:26px;font-weight:700;color:#fff;margin-bottom:12px;max-width:400px;text-transform:uppercase}tce-erro .error-msg{font-family:Rajdhani,sans-serif;font-size:16px;color:#ffffffbf;line-height:1.5;margin-bottom:28px;max-width:400px}tce-erro .error-info{margin-bottom:28px;padding:.75rem 1rem;background:#ffffff1a;border-radius:8px;border:1px solid rgba(255,255,255,.15);display:flex;flex-direction:column;gap:4px;max-width:400px;font-family:Rajdhani,sans-serif;font-size:.85rem;color:#fff9}tce-erro .error-info .trace-id{font-weight:700;color:#fff;letter-spacing:.5px}tce-erro .gradient-bg-button.p-button{background:var(--error-accent)!important;border:none!important;color:#fff!important;padding:.875rem 2.5rem;font-size:1rem;font-weight:600;font-family:Rajdhani,sans-serif;border-radius:8px;box-shadow:0 4px 15px #fb923c40;transition:all .3s ease}tce-erro .gradient-bg-button.p-button .p-button-label{font-weight:600}tce-erro .gradient-bg-button.p-button .p-button-icon{margin-right:8px}tce-erro .gradient-bg-button.p-button:hover{opacity:.88;box-shadow:0 6px 20px #fb923c59}tce-erro video.vere-video-erro{position:absolute;width:1350px;bottom:-52px;left:279px;filter:contrast(.9) brightness(.99);z-index:2;transform:scaleX(-1);opacity:0;transition:opacity .9s cubic-bezier(.22,.68,0,1.2)}tce-erro video.vere-video-erro.playing{opacity:1}tce-erro .luz{position:absolute;width:1110px;height:1868px;background:radial-gradient(ellipse,#45d4ff -25%,#51d9ff00 51%);z-index:0;pointer-events:none;bottom:-654px;left:582px}tce-erro .alerta{position:absolute;width:320px;height:auto;z-index:1;pointer-events:none;top:165px;right:400px;animation:alerta-enter 1.1s cubic-bezier(.22,.68,0,1.2) both;will-change:transform;filter:drop-shadow(0 1px 22px rgba(0,0,0,.35))}@keyframes error-enter{0%{opacity:0}to{opacity:1}}@keyframes alerta-enter{0%{opacity:0;transform:translateY(-60px) scale(.85) rotate(-4deg)}55%{opacity:1;transform:translateY(14px) scale(1.04) rotate(1.5deg)}75%{transform:translateY(-7px) scale(.98) rotate(-.5deg)}90%{transform:translateY(4px) scale(1.01) rotate(.2deg)}to{opacity:1;transform:translateY(0) scale(1) rotate(0)}}@media (width <= 1600px){tce-erro .landing-info{left:120px}tce-erro video.vere-video-erro{width:950px;left:60px;bottom:-30px}tce-erro .alerta{width:220px;top:120px;right:290px}tce-erro .luz{width:800px;height:1300px;left:350px;bottom:-450px}tce-erro .landing-decoration{width:700px;right:-250px}tce-erro .decoration-content{bottom:40px;right:30px;gap:16px 24px}tce-erro .decoration-logo img{width:130px}}@media (width <= 1366px){tce-erro .landing-info{width:480px;left:80px;top:calc(50% - 240px)}tce-erro .error-code{font-size:130px}tce-erro .error-title{font-size:22px}tce-erro video.vere-video-erro{width:750px;left:30px;bottom:-20px}tce-erro .alerta{width:180px;top:100px;right:420px}tce-erro .luz{width:600px;height:1000px;left:200px;bottom:-350px}tce-erro .landing-decoration{width:500px;right:-180px}tce-erro .decoration-content{bottom:30px;right:20px;gap:14px 20px}tce-erro .decoration-link{font-size:14px}tce-erro .decoration-logo img{width:100px}}@media (width <= 1024px){tce-erro .landing-info{width:400px;left:50%;transform:translate(-50%);top:calc(50% - 240px);text-align:center}tce-erro .error-box{text-align:center}tce-erro .error-msg{max-width:none}tce-erro .error-code{font-size:110px}tce-erro .error-title{font-size:20px}tce-erro video.vere-video-erro{width:700px;left:50%;margin-left:-350px;bottom:-20px}tce-erro .alerta{width:220px;top:10%;right:auto;left:50%;transform:translate(-50%)}tce-erro .luz{width:450px;height:800px;left:50%;transform:translate(-50%);bottom:-250px}tce-erro .landing-decoration{visibility:hidden}tce-erro .decoration-content{visibility:visible;bottom:30px;right:20px;gap:12px 16px}tce-erro .decoration-link{font-size:13px}tce-erro .decoration-logo img{width:90px}tce-erro .gradient-bg-button.p-button{padding:.75rem 1.5rem;font-size:.9rem}}@media (width <= 768px){tce-erro .landing-info{width:85%;top:calc(50% - 200px)}tce-erro .error-code{font-size:80px}tce-erro .error-title{font-size:18px}tce-erro .error-msg{font-size:14px}tce-erro video.vere-video-erro{width:500px;left:50%;margin-left:-250px;bottom:-10px}tce-erro .alerta{width:160px;top:8%;left:50%;transform:translate(-50%)}tce-erro .luz{width:300px;height:500px;left:50%;transform:translate(-50%);bottom:-150px}tce-erro .decoration-content{gap:10px 12px}tce-erro .decoration-link{font-size:12px}tce-erro .decoration-label{font-size:11px}tce-erro .decoration-logo img{width:70px}}@media (width <= 480px){tce-erro .landing-info{top:calc(50% - 160px)}tce-erro .error-code{font-size:60px}tce-erro .error-title{font-size:16px}tce-erro video.vere-video-erro{width:350px;left:50%;margin-left:-175px;bottom:0}tce-erro .alerta{width:120px;top:6%;left:50%;transform:translate(-50%)}tce-erro .luz{width:200px;height:350px;left:50%;transform:translate(-50%);bottom:-100px}tce-erro .decoration-content{gap:6px 8px}tce-erro .decoration-link{font-size:11px}tce-erro .decoration-label{display:none}tce-erro .decoration-logo img{width:50px}}\n'],
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TceErroComponent, [{
    type: Component,
    args: [{
      selector: "tce-erro",
      encapsulation: ViewEncapsulation.None,
      standalone: true,
      imports: [CommonModule, RouterModule, ButtonModule],
      template: `<div class="landing">
  <div class="landing-mask">
    <div class="mask-video"></div>
    <div class="mask-image"></div>
  </div>
  <video #videoEl loop playsinline preload="auto" class="vere-video-erro">
    <source src="https://www.tce.mg.gov.br/rodapePadrao/vere/vere_erro.webm" />
    Seu navegador n\xE3o suporta a tag de v\xEDdeo.
  </video>
  <img #alertaEl src="https://www.tce.mg.gov.br/rodapePadrao/vere/alerta.png" alt="Alerta" class="alerta" />
  <div class="luz"></div>
  <div class="landing-decoration">
    <div class="decoration-content">
      <div class="decoration-item">
        <span class="decoration-label">Seguran\xE7a</span>
        <a href="https://www.tce.mg.gov.br/noticia/Detalhe/1111625498" target="_blank" class="decoration-link"
          >POL\xCDTICA DE PRIVACIDADE</a
        >
      </div>
      <div class="decoration-item">
        <span class="decoration-label">Cr\xEDticas ou sugest\xF5es</span>
        <a href="https://ouvidoria.tce.mg.gov.br/" target="_blank" class="decoration-link">OUVIDORIA TCE</a>
      </div>
      <div class="decoration-item">
        <span class="decoration-label">Atendimento ao usu\xE1rio</span>
        <a href="https://www.tce.mg.gov.br/fale_tce/" target="_blank" class="decoration-link">FALE COM O TCE</a>
      </div>
      <a href="https://www.tce.mg.gov.br" target="_blank" class="decoration-logo">
        <img src="https://www.tce.mg.gov.br/Content/images/logo-tcemg.png" alt="TCE-MG" />
      </a>
    </div>
  </div>
  <div class="landing-info">
    <div class="error-box">
      @if (errorDetails && errorDetails.statusCode) {
        <div class="error-code">{{ errorDetails.statusCode }}</div>
      }
      <div class="error-title">
        @if (errorDetails && errorDetails.description) {
          {{ errorDetails.description }}
        } @else {
          Ocorreu um erro durante o processo de autentica\xE7\xE3o. Tente novamente ou entre em contato com o suporte.
        }
      </div>
      @if (errorDetails && errorDetails.traceId) {
        <div class="error-info">
          <span>ID de Rastreamento:</span>
          <span class="trace-id">{{ errorDetails.traceId }}</span>
        </div>
      }
      <p-button [routerLink]="['']" icon="fi fi-rr-home" label="Voltar" styleClass="gradient-bg-button" />
    </div>
  </div>
</div>
`,
      styles: ['@import"https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Titillium+Web:wght@700;900&display=swap";tce-erro{--error-accent: #ef4444}tce-erro a,tce-erro h1,tce-erro h2,tce-erro h3,tce-erro h4,tce-erro h5,tce-erro h6,tce-erro p{color:#3e3f5e;font-family:Rajdhani,sans-serif;line-height:1em;margin:0}tce-erro .landing{width:100%;height:100%;background:url(https://www.tce.mg.gov.br/rodapePadrao/vere/bg.jpg) no-repeat 0;background-size:cover;position:fixed;top:0;left:0}tce-erro .landing .landing-decoration{width:993px;height:140%;border-radius:50%;background:#fff url(https://www.tce.mg.gov.br/rodapePadrao/vere/dot.png) repeat 0 0;position:absolute;top:-20%;right:-388px;pointer-events:none}tce-erro .decoration-content{position:fixed;bottom:60px;right:40px;display:grid;grid-template-columns:max-content max-content;gap:20px 32px;align-items:center;z-index:6;pointer-events:auto}tce-erro .decoration-item{display:flex;flex-direction:column;gap:4px}tce-erro .decoration-label{font-family:Rajdhani,sans-serif;font-size:14px;font-weight:600;color:#3e3f5e;letter-spacing:.3px}tce-erro .decoration-link{font-family:Rajdhani,sans-serif;font-size:16px;font-weight:700;color:#1d49a6;text-decoration:none;letter-spacing:.5px;transition:opacity .2s}tce-erro .decoration-link:hover{opacity:.75}tce-erro .decoration-logo img{width:160px;height:auto}tce-erro .landing-mask{position:absolute;top:0;left:0;width:100%;height:100%;overflow:hidden;background-color:#b9f9ff;z-index:0}tce-erro .mask-video{position:absolute;top:0;left:0;width:100%;height:100%;background:#1d49a6;background:linear-gradient(90deg,#002451eb 38%,#080c1a3d);z-index:2;opacity:1}tce-erro .mask-image{position:fixed;top:0;left:0;width:100%;height:100%;background:url(https://www.tce.mg.gov.br/rodapePadrao/vere/sala.jpg) no-repeat 0;background-size:cover;background-position:center center;z-index:1;mix-blend-mode:multiply;opacity:1}tce-erro .landing-info{width:584px;position:absolute;top:calc(50% - 270px);left:391px;z-index:5}tce-erro .error-box{text-align:left;margin-top:28px;animation:error-enter .5s cubic-bezier(.22,.68,0,1.2) both;will-change:transform}tce-erro .error-code{font-family:Titillium Web,sans-serif;font-size:183px;font-weight:900;line-height:1;color:var(--error-accent);letter-spacing:2px;margin-bottom:8px;text-shadow:0 2px 24px rgba(0,0,0,.18)}tce-erro .error-title{font-family:Titillium Web,sans-serif;font-size:26px;font-weight:700;color:#fff;margin-bottom:12px;max-width:400px;text-transform:uppercase}tce-erro .error-msg{font-family:Rajdhani,sans-serif;font-size:16px;color:#ffffffbf;line-height:1.5;margin-bottom:28px;max-width:400px}tce-erro .error-info{margin-bottom:28px;padding:.75rem 1rem;background:#ffffff1a;border-radius:8px;border:1px solid rgba(255,255,255,.15);display:flex;flex-direction:column;gap:4px;max-width:400px;font-family:Rajdhani,sans-serif;font-size:.85rem;color:#fff9}tce-erro .error-info .trace-id{font-weight:700;color:#fff;letter-spacing:.5px}tce-erro .gradient-bg-button.p-button{background:var(--error-accent)!important;border:none!important;color:#fff!important;padding:.875rem 2.5rem;font-size:1rem;font-weight:600;font-family:Rajdhani,sans-serif;border-radius:8px;box-shadow:0 4px 15px #fb923c40;transition:all .3s ease}tce-erro .gradient-bg-button.p-button .p-button-label{font-weight:600}tce-erro .gradient-bg-button.p-button .p-button-icon{margin-right:8px}tce-erro .gradient-bg-button.p-button:hover{opacity:.88;box-shadow:0 6px 20px #fb923c59}tce-erro video.vere-video-erro{position:absolute;width:1350px;bottom:-52px;left:279px;filter:contrast(.9) brightness(.99);z-index:2;transform:scaleX(-1);opacity:0;transition:opacity .9s cubic-bezier(.22,.68,0,1.2)}tce-erro video.vere-video-erro.playing{opacity:1}tce-erro .luz{position:absolute;width:1110px;height:1868px;background:radial-gradient(ellipse,#45d4ff -25%,#51d9ff00 51%);z-index:0;pointer-events:none;bottom:-654px;left:582px}tce-erro .alerta{position:absolute;width:320px;height:auto;z-index:1;pointer-events:none;top:165px;right:400px;animation:alerta-enter 1.1s cubic-bezier(.22,.68,0,1.2) both;will-change:transform;filter:drop-shadow(0 1px 22px rgba(0,0,0,.35))}@keyframes error-enter{0%{opacity:0}to{opacity:1}}@keyframes alerta-enter{0%{opacity:0;transform:translateY(-60px) scale(.85) rotate(-4deg)}55%{opacity:1;transform:translateY(14px) scale(1.04) rotate(1.5deg)}75%{transform:translateY(-7px) scale(.98) rotate(-.5deg)}90%{transform:translateY(4px) scale(1.01) rotate(.2deg)}to{opacity:1;transform:translateY(0) scale(1) rotate(0)}}@media (width <= 1600px){tce-erro .landing-info{left:120px}tce-erro video.vere-video-erro{width:950px;left:60px;bottom:-30px}tce-erro .alerta{width:220px;top:120px;right:290px}tce-erro .luz{width:800px;height:1300px;left:350px;bottom:-450px}tce-erro .landing-decoration{width:700px;right:-250px}tce-erro .decoration-content{bottom:40px;right:30px;gap:16px 24px}tce-erro .decoration-logo img{width:130px}}@media (width <= 1366px){tce-erro .landing-info{width:480px;left:80px;top:calc(50% - 240px)}tce-erro .error-code{font-size:130px}tce-erro .error-title{font-size:22px}tce-erro video.vere-video-erro{width:750px;left:30px;bottom:-20px}tce-erro .alerta{width:180px;top:100px;right:420px}tce-erro .luz{width:600px;height:1000px;left:200px;bottom:-350px}tce-erro .landing-decoration{width:500px;right:-180px}tce-erro .decoration-content{bottom:30px;right:20px;gap:14px 20px}tce-erro .decoration-link{font-size:14px}tce-erro .decoration-logo img{width:100px}}@media (width <= 1024px){tce-erro .landing-info{width:400px;left:50%;transform:translate(-50%);top:calc(50% - 240px);text-align:center}tce-erro .error-box{text-align:center}tce-erro .error-msg{max-width:none}tce-erro .error-code{font-size:110px}tce-erro .error-title{font-size:20px}tce-erro video.vere-video-erro{width:700px;left:50%;margin-left:-350px;bottom:-20px}tce-erro .alerta{width:220px;top:10%;right:auto;left:50%;transform:translate(-50%)}tce-erro .luz{width:450px;height:800px;left:50%;transform:translate(-50%);bottom:-250px}tce-erro .landing-decoration{visibility:hidden}tce-erro .decoration-content{visibility:visible;bottom:30px;right:20px;gap:12px 16px}tce-erro .decoration-link{font-size:13px}tce-erro .decoration-logo img{width:90px}tce-erro .gradient-bg-button.p-button{padding:.75rem 1.5rem;font-size:.9rem}}@media (width <= 768px){tce-erro .landing-info{width:85%;top:calc(50% - 200px)}tce-erro .error-code{font-size:80px}tce-erro .error-title{font-size:18px}tce-erro .error-msg{font-size:14px}tce-erro video.vere-video-erro{width:500px;left:50%;margin-left:-250px;bottom:-10px}tce-erro .alerta{width:160px;top:8%;left:50%;transform:translate(-50%)}tce-erro .luz{width:300px;height:500px;left:50%;transform:translate(-50%);bottom:-150px}tce-erro .decoration-content{gap:10px 12px}tce-erro .decoration-link{font-size:12px}tce-erro .decoration-label{font-size:11px}tce-erro .decoration-logo img{width:70px}}@media (width <= 480px){tce-erro .landing-info{top:calc(50% - 160px)}tce-erro .error-code{font-size:60px}tce-erro .error-title{font-size:16px}tce-erro video.vere-video-erro{width:350px;left:50%;margin-left:-175px;bottom:0}tce-erro .alerta{width:120px;top:6%;left:50%;transform:translate(-50%)}tce-erro .luz{width:200px;height:350px;left:50%;transform:translate(-50%);bottom:-100px}tce-erro .decoration-content{gap:6px 8px}tce-erro .decoration-link{font-size:11px}tce-erro .decoration-label{display:none}tce-erro .decoration-logo img{width:50px}}\n']
    }]
  }], () => [], {
    alertaEl: [{
      type: ViewChild,
      args: ["alertaEl", {
        static: true
      }]
    }],
    videoEl: [{
      type: ViewChild,
      args: ["videoEl", {
        static: true
      }]
    }],
    onMouseMove: [{
      type: HostListener,
      args: ["window:mousemove", ["$event"]]
    }],
    onMouseLeave: [{
      type: HostListener,
      args: ["window:mouseleave"]
    }],
    onResize: [{
      type: HostListener,
      args: ["window:resize"]
    }]
  });
})();
export {
  TceErroComponent
};
//# sourceMappingURL=chunk-72G7QT5Y.js.map
