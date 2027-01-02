import{$ as e,A as t,At as n,B,Dt as E,Et as a,F,G,H,J,K,M,O,Ot as p,R,Tt as T,V,W,Y,at as y,b,bt as r,ct as S,dt as C,ft as w,h,i,it as D,j,k,kt as A,m,ot as d,pt as N,q,rt as o,t as I,ut as L,wt as f,x,z}from"./index-5gvZHIsh.js";import{t as g}from"./countries-V3qOgsKD.js";var c=class e{place=T(void 0);static ɵfac=function(t){return new(t||e)};static ɵprov=a({token:e,factory:e.ɵfac,providedIn:`root`})},U=[{id:`clean`,name:`Clean`},{id:`journal`,name:`Journal`},{id:`glass`,name:`Glass`},{id:`lumen`,name:`Lumen`},{id:`album`,name:`Album`}],_=[{id:`light`,name:`Clair`},{id:`dark`,name:`Sombre`}],s=class e{look;document=f(r);root=this.document.documentElement;constructor(){let e=e=>this.root.getAttribute(e);this.look=T({feel:U.find(({id:t})=>t===e(`data-feel`))?.id??`album`,mode:_.find(({id:t})=>t===e(`data-mode`))?.id??`light`})}choose(e){let t={...this.look(),...e},n=this.holdScroll();this.root.setAttribute(`data-feel`,t.feel),this.root.setAttribute(`data-mode`,t.mode),this.look.set(t),n();let{scrollY:B}=window;this.document.fonts.ready.then(()=>{Math.abs(window.scrollY-B)<=1&&n()});try{localStorage.setItem(`look`,`${t.feel} ${t.mode}`)}catch{}}holdScroll(){let e=window.innerHeight*.4,t=[...this.document.querySelectorAll(`main :is(section, li, h1, h2, h3, p, img)`)].filter(e=>e.checkVisibility()),n=t.map(e=>e.getBoundingClientRect().top),B=Math.max(...n.filter(t=>t<=e)),E=t[n.indexOf(B)];return!E||!window.scrollY?()=>void 0:()=>{window.scrollBy({top:E.getBoundingClientRect().top-B,behavior:`instant`})}}static ɵfac=function(t){return new(t||e)};static ɵprov=a({token:e,factory:e.ɵfac,providedIn:`root`})},u=(e,t)=>t.id;function P(e,t){if(e&1){let e=q();B(0,`label`)(1,`input`,6),V(`change`,function(){let t=n(e).$implicit,B=Y();return A(B.lookService.choose({mode:t.id}))}),z(),B(2,`span`,7),C(3),z()()}if(e&2){let e=t.$implicit,n=Y();O(),H(`checked`,n.look().mode===e.id),O(2),w(e.name)}}function l(e,t){if(e&1){let e=q();B(0,`label`)(1,`input`,8),V(`change`,function(){let t=n(e).$implicit,B=Y();return A(B.lookService.choose({feel:t.id}))}),z(),B(2,`span`,9),C(3,`Aa`),z(),C(4),z()}if(e&2){let e=t.$implicit,n=Y();O(),H(`checked`,n.look().feel===e.id),O(),k(`data-feel`,e.id)(`data-mode`,n.look().mode),O(2),N(` `,e.name,` `)}}var v=class e{lookService=f(s);look=this.lookService.look;feels=U;modes=_;static ɵfac=function(t){return new(t||e)};static ɵcmp=F({type:e,selectors:[[`app-look-picker`]],decls:17,vars:0,consts:[[`type`,`button`,`popovertarget`,`look`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`],[`cx`,`12`,`cy`,`12`,`r`,`9`],[`d`,`M12 3a9 9 0 0 1 0 18z`],[`id`,`look`,`popover`,``,`role`,`group`,`aria-label`,`Apparence`],[1,`modes`],[`type`,`radio`,`name`,`mode`,3,`change`,`checked`],[1,`sample`],[`type`,`radio`,`name`,`feel`,3,`change`,`checked`],[`aria-hidden`,`true`,1,`sample`]],template:function(e,t){e&1&&(B(0,`button`,0),p(),B(1,`svg`,1),R(2,`circle`,2)(3,`path`,3),z(),E(),B(4,`span`),C(5,`Apparence`),z()(),B(6,`div`,4)(7,`fieldset`,5)(8,`legend`),C(9,`Clair ou sombre`),z(),y(10,P,4,2,`label`,null,u),z(),B(12,`fieldset`)(13,`legend`),C(14,`Style`),z(),y(15,l,5,4,`label`,null,u),z()()),e&2&&(O(10),D(t.modes),O(5),D(t.feels))},styles:[`
button[_ngcontent-%COMP%] {
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  min-width: 48px;
  min-height: 48px;
  padding: 0 12px;
  border: 0;
  border-radius: 99px;
  color: var(--%NS%ink);
  background: none;
  font: var(--%NS%label-strong) 1.0625rem/1.5 var(--%NS%font-body);
  cursor: pointer;
}
button[_ngcontent-%COMP%]:hover {
  background: var(--%NS%pale);
}
button[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {
  width: 22px;
  height: 22px;
}
@media (width < 800px) {
  button[_ngcontent-%COMP%] {
    padding: 0;
  }
  button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
}

circle[_ngcontent-%COMP%] {
  fill: none;
  stroke: currentcolor;
  stroke-width: 2.2;
}

path[_ngcontent-%COMP%] {
  fill: currentcolor;
}

[popover][_ngcontent-%COMP%] {
  position: fixed;
  inset: calc(var(--%NS%header) + 6px) max(16px, var(--%NS%side) - 12px) auto auto;
  width: 392px;
  max-width: calc(100vw - 20px);
  max-height: calc(100svh - var(--%NS%header) - 24px);
  overflow: auto;
  margin: 0;
  padding: 16px;
  border: 1px solid var(--%NS%line);
  border-radius: calc(var(--%NS%radius) + 4px);
  color: var(--%NS%ink);
  background: var(--%NS%background);
  box-shadow: 0 14px 44px var(--%NS%shadow);
  font: 400 1rem/1.4 var(--%NS%font-body);
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--%NS%accent) 38%, transparent) transparent;
}
[data-feel=glass][_nghost-%COMP%]   [popover][_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   [popover][_ngcontent-%COMP%] {
  background: var(--%NS%solid);
}
[data-feel=album][_nghost-%COMP%]   [popover][_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   [popover][_ngcontent-%COMP%] {
  background: var(--%NS%solid);
}
[data-feel=lumen][_nghost-%COMP%]   [popover][_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   [popover][_ngcontent-%COMP%] {
  isolation: isolate;
  border: 0;
  border-radius: var(--%NS%frame-radius);
  background: radial-gradient(75% 62% at 18% 112%, color-mix(in srgb, var(--%NS%light-1) var(--%NS%light-at-rest), transparent), transparent), radial-gradient(75% 55% at 92% 114%, color-mix(in srgb, var(--%NS%light-3) var(--%NS%light-at-rest), transparent), transparent), var(--%NS%card);
  box-shadow: inset 0 0 0 var(--%NS%frame-width) var(--%NS%frame);
  padding: 26px;
}
@media (width < 800px) {
  [data-feel=lumen][_nghost-%COMP%]   [popover][_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   [popover][_ngcontent-%COMP%] {
    padding: 20px;
  }
}
@media (width < 800px) {
  [popover][_ngcontent-%COMP%] {
    inset: calc(var(--%NS%header) + 2px) 10px auto;
    width: auto;
  }
}

fieldset[_ngcontent-%COMP%] {
  display: grid;
  grid-auto-columns: 1fr;
  grid-auto-flow: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  border: 0;
}
fieldset[_ngcontent-%COMP%]    + fieldset[_ngcontent-%COMP%] {
  margin-top: 16px;
}

legend[_ngcontent-%COMP%] {
  padding: 0 0 6px;
  font-weight: 700;
}

label[_ngcontent-%COMP%] {
  position: relative;
  display: grid;
  gap: 6px;
  justify-items: center;
  font-size: 0.8125rem;
  line-height: 1.2;
  cursor: pointer;
}
label[_ngcontent-%COMP%]:has(:checked) {
  font-weight: 700;
}


input[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}

.sample[_ngcontent-%COMP%] {
  display: grid;
  place-items: center;
  overflow: hidden;
  width: 100%;
  height: 52px;
  border-radius: var(--%NS%radius);
  color: var(--%NS%ink);
  background: var(--%NS%background);
  box-shadow: inset 0 -6px var(--%NS%teal), inset 0 0 0 1px var(--%NS%line);
  font: var(--%NS%heading) 1.35rem/1 var(--%NS%font-head);
}
.modes[_ngcontent-%COMP%]   .sample[_ngcontent-%COMP%] {
  height: 44px;
  border-radius: 10px;
  background: none;
  box-shadow: inset 0 0 0 1px var(--%NS%line);
  font: 600 1rem/1 var(--%NS%font-body);
}
[_ngcontent-%COMP%]:checked    + .sample[_ngcontent-%COMP%] {
  outline: 3px solid var(--%NS%accent);
  outline-offset: 2px;
}
[_ngcontent-%COMP%]:focus-visible    + .sample[_ngcontent-%COMP%] {
  outline: 3px dashed var(--%NS%ink);
  outline-offset: 3px;
}
.sample[data-feel=glass][_ngcontent-%COMP%], .sample[data-feel=album][_ngcontent-%COMP%] {
  background: var(--%NS%sample);
}`]})};function X(e,t){if(e&1){let e=q();K(0,`button`,13),J(`click`,function(){n(e);let t=Y(),B=o(2);return A(t.backToTop(B))}),p(),K(1,`svg`,6),W(2,`use`,14),G(),E(),K(3,`span`),C(4,`Retour en haut`),G()()}}var Z=class t{view=h();lookedAt=f(c).place;placeInTimeline=b(()=>this.view()===`timeline`?void 0:this.lookedAt());mapLink=b(()=>{let e=g.find(({places:e})=>e.some(({slug:e})=>e===this.lookedAt()));return e&&this.view()!==`map`?[`/pays`,e.slug]:[`/carte`]});farDown=T(!1);measureScroll(){this.farDown.set(window.scrollY>=window.innerHeight*1.5)}backToTop(e){window.scrollTo(0,0),e.focus({preventScroll:!0})}static ɵfac=function(e){return new(e||t)};static ɵcmp=F({type:t,selectors:[[`app-site-header`]],hostBindings:function(e,t){e&1&&J(`scroll`,function(){return t.measureScroll()},S)},inputs:{view:[1,`view`]},decls:20,vars:6,consts:[[`logo`,``],[`routerLink`,`/`,`aria-label`,`1001 Marches, accueil`,1,`logo`],[`viewBox`,`0 0 8087 1640`,`aria-hidden`,`true`],[`href`,`logo.svg#logo`],[`aria-label`,`Explorer`],[`routerLink`,`/`,3,`fragment`],[`aria-hidden`,`true`],[`href`,`icons.svg#timeline`],[3,`routerLink`],[`href`,`icons.svg#map`],[`routerLink`,`/photos`],[`href`,`icons.svg#photos`],[`type`,`button`],[`type`,`button`,3,`click`],[`href`,`icons.svg#up`]],template:function(t,n){t&1&&(K(0,`header`)(1,`a`,1,0),p(),K(3,`svg`,2),W(4,`use`,3),G()(),E(),K(5,`nav`,4)(6,`a`,5),p(),K(7,`svg`,6),W(8,`use`,7),G(),C(9,` Fil du temps `),G(),E(),K(10,`a`,8),p(),K(11,`svg`,6),W(12,`use`,9),G(),C(13,` Carte `),G(),E(),K(14,`a`,10),p(),K(15,`svg`,6),W(16,`use`,11),G(),C(17,` Photos `),G()(),E(),W(18,`app-look-picker`),M(19,X,5,0,`button`,12),G()),t&2&&(O(6),e(`fragment`,n.placeInTimeline()),k(`aria-current`,n.view()===`timeline`||null),O(4),e(`routerLink`,n.mapLink()),k(`aria-current`,n.view()===`map`||null),O(4),k(`aria-current`,n.view()===`photos`||null),O(5),j(n.farDown()?19:-1))},dependencies:[v,i],styles:[`
header[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--%NS%header);
  padding: 0 var(--%NS%side);
  background: var(--%NS%card);
}
@media (width < 800px) {
  header[_ngcontent-%COMP%] {
    justify-content: center;
  }
}
[data-feel=glass][_nghost-%COMP%]   header[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   header[_ngcontent-%COMP%] {
  background: none;
  
}
@media not (prefers-reduced-transparency: reduce) {
  [data-feel=glass][_nghost-%COMP%]   header[_ngcontent-%COMP%]::before, [data-feel=glass]   [_nghost-%COMP%]   header[_ngcontent-%COMP%]::before {
    -webkit-backdrop-filter: blur(22px) saturate(1.6);
    backdrop-filter: blur(22px) saturate(1.6);
  }
}
[data-feel=glass][_nghost-%COMP%]   header[_ngcontent-%COMP%]::before, [data-feel=glass]   [_nghost-%COMP%]   header[_ngcontent-%COMP%]::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  background: var(--%NS%card);
  content: "";
}
[data-feel=album][_nghost-%COMP%]   header[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   header[_ngcontent-%COMP%] {
  background: none;
  
}
@media not (prefers-reduced-transparency: reduce) {
  [data-feel=album][_nghost-%COMP%]   header[_ngcontent-%COMP%]::before, [data-feel=album]   [_nghost-%COMP%]   header[_ngcontent-%COMP%]::before {
    -webkit-backdrop-filter: blur(22px) saturate(1.6);
    backdrop-filter: blur(22px) saturate(1.6);
  }
}
[data-feel=album][_nghost-%COMP%]   header[_ngcontent-%COMP%]::before, [data-feel=album]   [_nghost-%COMP%]   header[_ngcontent-%COMP%]::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  background: var(--%NS%card);
  content: "";
}
@media (width >= 800px) {
  [data-feel=lumen][_nghost-%COMP%]   header[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   header[_ngcontent-%COMP%] {
    border-bottom: 1px solid var(--%NS%line);
  }
}

nav[_ngcontent-%COMP%] {
  display: flex;
  gap: 4px;
  margin-left: auto;
  padding: 4px;
  border-radius: 99px;
  background: var(--%NS%wash);
}
nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 18px;
  border-radius: 99px;
  font-weight: var(--%NS%label-strong);
  text-decoration: none;
}
nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {
  background: var(--%NS%pale);
}
nav[_ngcontent-%COMP%]   a[aria-current][_ngcontent-%COMP%] {
  color: var(--%NS%on-teal);
  background: var(--%NS%teal);
}
[data-feel=journal][_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[aria-current][_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[aria-current][_ngcontent-%COMP%] {
  border: 2px solid var(--%NS%ink);
  border-radius: 255px 18px 225px 18px/18px 225px 18px 255px;
}
[data-feel=lumen][_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
  position: relative;
  isolation: isolate;
}
[data-feel=lumen][_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(90deg in oklab, transparent 0%, color-mix(in srgb, var(--%NS%light-1) 35%, transparent) 8%, var(--%NS%light-1) 19%, var(--%NS%light-2) 33%, var(--%NS%light-3) 46%, color-mix(in srgb, var(--%NS%light-3) 35%, transparent) 57%, transparent 66%) 125% 0/180% 100% repeat-x;
  opacity: 0;
  content: "";
  pointer-events: none;
}
@media (prefers-reduced-motion: no-preference) {
  [data-feel=lumen][_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]::before {
    transition: opacity 0.5s;
  }
}
@media (prefers-reduced-motion: reduce) {
  [data-feel=lumen][_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]::before {
    background-position-x: 0;
  }
}
@media (hover: hover) {
  [data-feel=lumen][_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover::before, [data-feel=lumen]   [_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover::before, [data-feel=lumen][_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:focus-visible::before, [data-feel=lumen]   [_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:focus-visible::before {
    opacity: 50%;
  }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  [data-feel=lumen][_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover::before, [data-feel=lumen]   [_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover::before, [data-feel=lumen][_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:focus-visible::before, [data-feel=lumen]   [_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:focus-visible::before {
    animation: _ngcontent-%COMP%_pass 1.3s linear infinite;
  }
}
@media (hover: hover) {
  [data-feel=lumen][_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:focus-visible:not(:hover)::before, [data-feel=lumen]   [_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:focus-visible:not(:hover)::before {
    animation-iteration-count: 1.56;
    animation-fill-mode: forwards;
  }
}
[data-feel=lumen][_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[aria-current][_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   nav[_ngcontent-%COMP%]   a[aria-current][_ngcontent-%COMP%] {
  --%NS%light-1: oklch(from var(--%NS%teal) calc(l + 0.06) calc(c * 0.9) calc(h + 36.75));
  --%NS%light-2: oklch(from var(--%NS%teal) calc(l + 0.06) calc(c * 0.9) h);
  --%NS%light-3: oklch(from var(--%NS%teal) calc(l + 0.06) calc(c * 0.8) calc(h - 105));
}
nav[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {
  width: 20px;
  height: 20px;
}
@media (width >= 800px) {
  [data-feel=journal][_nghost-%COMP%]   nav[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   nav[_ngcontent-%COMP%] {
    background: none;
  }
}
[data-feel=lumen][_nghost-%COMP%]   nav[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   nav[_ngcontent-%COMP%] {
  background: var(--%NS%frame);
}
@media (width < 800px) {
  nav[_ngcontent-%COMP%] {
    position: fixed;
    z-index: 20;
    inset: auto 0 0;
    gap: 6px;
    height: var(--%NS%tabs);
    padding: 6px 10px calc(6px + env(safe-area-inset-bottom));
    border-top: 1px solid var(--%NS%line);
    border-radius: 0;
    background: var(--%NS%card);
  }
  nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
    flex: 1;
    flex-direction: column;
    justify-content: center;
    gap: 2px;
    padding: 0 6px;
    font-size: 0.875rem;
    line-height: 1.3;
  }
}
@media (width < 800px) and (not (prefers-reduced-transparency: reduce)) {
  [data-feel=glass][_nghost-%COMP%]   nav[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   nav[_ngcontent-%COMP%] {
    -webkit-backdrop-filter: blur(22px) saturate(1.6);
    backdrop-filter: blur(22px) saturate(1.6);
  }
}
@media (width < 800px) and (not (prefers-reduced-transparency: reduce)) {
  [data-feel=album][_nghost-%COMP%]   nav[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   nav[_ngcontent-%COMP%] {
    -webkit-backdrop-filter: blur(22px) saturate(1.6);
    backdrop-filter: blur(22px) saturate(1.6);
  }
}
@media (width < 800px) {
  [data-feel=lumen][_nghost-%COMP%]   nav[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   nav[_ngcontent-%COMP%] {
    background: var(--%NS%card);
  }
}

app-look-picker[_ngcontent-%COMP%] {
  margin: 0 -12px 0 8px;
}
@media (width < 800px) {
  app-look-picker[_ngcontent-%COMP%] {
    position: absolute;
    right: 8px;
    margin: 0;
  }
}

.logo[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {
  display: block;
  width: auto;
  height: 52px;
}
@media (width < 800px) {
  .logo[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {
    height: 44px;
  }
}

button[_ngcontent-%COMP%] {
  position: fixed;
  z-index: 20;
  right: var(--%NS%side);
  bottom: calc(24px + env(safe-area-inset-bottom));
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 0 20px 0 14px;
  border: 0;
  border-radius: 99px;
  color: var(--%NS%on-teal);
  background: var(--%NS%teal);
  box-shadow: 0 4px 18px var(--%NS%shadow);
  font: var(--%NS%label-strong) 1rem/1.4 var(--%NS%font-body);
  cursor: pointer;
}
button[_ngcontent-%COMP%]:hover {
  text-decoration: underline;
}
[data-feel=lumen][_nghost-%COMP%]   button[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   button[_ngcontent-%COMP%] {
  --%NS%light-1: oklch(from var(--%NS%teal) calc(l + 0.06) calc(c * 0.9) calc(h + 36.75));
  --%NS%light-2: oklch(from var(--%NS%teal) calc(l + 0.06) calc(c * 0.9) h);
  --%NS%light-3: oklch(from var(--%NS%teal) calc(l + 0.06) calc(c * 0.8) calc(h - 105));
  position: relative;
  isolation: isolate;
}
[data-feel=lumen][_nghost-%COMP%]   button[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   button[_ngcontent-%COMP%]::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(90deg in oklab, transparent 0%, color-mix(in srgb, var(--%NS%light-1) 35%, transparent) 8%, var(--%NS%light-1) 19%, var(--%NS%light-2) 33%, var(--%NS%light-3) 46%, color-mix(in srgb, var(--%NS%light-3) 35%, transparent) 57%, transparent 66%) 125% 0/180% 100% repeat-x;
  opacity: 0;
  content: "";
  pointer-events: none;
}
@media (prefers-reduced-motion: no-preference) {
  [data-feel=lumen][_nghost-%COMP%]   button[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   button[_ngcontent-%COMP%]::before {
    transition: opacity 0.5s;
  }
}
@media (prefers-reduced-motion: reduce) {
  [data-feel=lumen][_nghost-%COMP%]   button[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   button[_ngcontent-%COMP%]::before {
    background-position-x: 0;
  }
}
@media (hover: hover) {
  [data-feel=lumen][_nghost-%COMP%]   button[_ngcontent-%COMP%]:hover::before, [data-feel=lumen]   [_nghost-%COMP%]   button[_ngcontent-%COMP%]:hover::before, [data-feel=lumen][_nghost-%COMP%]   button[_ngcontent-%COMP%]:focus-visible::before, [data-feel=lumen]   [_nghost-%COMP%]   button[_ngcontent-%COMP%]:focus-visible::before {
    opacity: 50%;
  }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  [data-feel=lumen][_nghost-%COMP%]   button[_ngcontent-%COMP%]:hover::before, [data-feel=lumen]   [_nghost-%COMP%]   button[_ngcontent-%COMP%]:hover::before, [data-feel=lumen][_nghost-%COMP%]   button[_ngcontent-%COMP%]:focus-visible::before, [data-feel=lumen]   [_nghost-%COMP%]   button[_ngcontent-%COMP%]:focus-visible::before {
    animation: _ngcontent-%COMP%_pass 1.3s linear infinite;
  }
}
@media (hover: hover) {
  [data-feel=lumen][_nghost-%COMP%]   button[_ngcontent-%COMP%]:focus-visible:not(:hover)::before, [data-feel=lumen]   [_nghost-%COMP%]   button[_ngcontent-%COMP%]:focus-visible:not(:hover)::before {
    animation-iteration-count: 1.56;
    animation-fill-mode: forwards;
  }
}
[data-feel=lumen][_nghost-%COMP%]   button[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   button[_ngcontent-%COMP%] {
  position: fixed;
}
button[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {
  width: 22px;
  height: 22px;
}
@media (width < 800px) {
  button[_ngcontent-%COMP%] {
    right: 12px;
    bottom: calc(12px + var(--%NS%tabs));
    justify-content: center;
    width: 48px;
    padding: 0;
  }
  button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
}

@keyframes _ngcontent-%COMP%_pass {
  to {
    background-position-x: -100%;
  }
}`]})};function Q(e,t){if(e&1&&R(0,`div`),e&2){let e=t.$implicit;L(`background-image`,e.image)}}var $=class e{photo=h.required();besidePath=h(!1,{transform:m});layers=x({source:this.photo,computation:(e,t)=>[...(t?.value??[]).slice(-3),{image:`url("${I(e)}")`}]});light=T(void 0);look=f(s).look;moveLight({clientX:e,clientY:t,pointerType:n}){this.look().feel===`lumen`&&n!==`touch`&&this.light.set({x:e,y:t})}static ɵfac=function(t){return new(t||e)};static ɵcmp=F({type:e,selectors:[[`app-backdrop`]],hostAttrs:[`aria-hidden`,`true`],hostBindings:function(e,t){e&1&&J(`pointermove`,function(e){return t.moveLight(e)},S)},inputs:{photo:[1,`photo`],besidePath:[1,`besidePath`]},decls:6,vars:6,consts:[[1,`photos`],[3,`background-image`],[1,`lines`],[1,`light`],[1,`stars`]],template:function(e,n){e&1&&(B(0,`div`,0),y(1,Q,1,2,`div`,1,d),z(),R(3,`div`,2)(4,`div`,3)(5,`div`,4)),e&2&&(O(),D(n.layers()),O(2),t(`beside-path`,n.besidePath()),O(),L(`--%NS%x`,n.light()?.x,`px`)(`--%NS%y`,n.light()?.y,`px`))},styles:[`
div[_ngcontent-%COMP%] {
  display: none;
  pointer-events: none;
}

[data-feel=glass][_nghost-%COMP%]   .photos[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .photos[_ngcontent-%COMP%] {
  position: fixed;
  z-index: -1;
  inset: 0;
  display: block;
  overflow: hidden;
  
  height: 100lvh;
}
[data-feel=glass][_nghost-%COMP%]   .photos[_ngcontent-%COMP%]   div[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .photos[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {
  position: absolute;
  inset: -2%;
  display: block;
  background: center/cover;
}
@media (prefers-reduced-motion: no-preference) {
  [data-feel=glass][_nghost-%COMP%]   .photos[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]    + div[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .photos[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]    + div[_ngcontent-%COMP%] {
    animation: _ngcontent-%COMP%_appear 0.9s;
  }
}
[data-feel=glass][_nghost-%COMP%]   .photos[_ngcontent-%COMP%]::after, [data-feel=glass]   [_nghost-%COMP%]   .photos[_ngcontent-%COMP%]::after {
  position: absolute;
  inset: 0;
  background: var(--%NS%scrim);
  content: "";
}
[data-feel=album][_nghost-%COMP%]   .photos[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .photos[_ngcontent-%COMP%] {
  position: fixed;
  z-index: -1;
  inset: 0;
  display: block;
  overflow: hidden;
  
  height: 100lvh;
}
[data-feel=album][_nghost-%COMP%]   .photos[_ngcontent-%COMP%]   div[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .photos[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {
  position: absolute;
  inset: -2%;
  display: block;
  background: center/cover;
}
@media (prefers-reduced-motion: no-preference) {
  [data-feel=album][_nghost-%COMP%]   .photos[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]    + div[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .photos[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]    + div[_ngcontent-%COMP%] {
    animation: _ngcontent-%COMP%_appear 0.9s;
  }
}
[data-feel=album][_nghost-%COMP%]   .photos[_ngcontent-%COMP%]::after, [data-feel=album]   [_nghost-%COMP%]   .photos[_ngcontent-%COMP%]::after {
  position: absolute;
  inset: 0;
  background: var(--%NS%scrim);
  content: "";
}

@keyframes _ngcontent-%COMP%_appear {
  from {
    opacity: 0;
  }
}

[data-feel=lumen][_nghost-%COMP%]   .lines[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .lines[_ngcontent-%COMP%] {
  position: absolute;
  z-index: -1;
  inset: 0;
  display: block;
  background: var(--%NS%lines) 50% 0/1200px;
}


.beside-path[_ngcontent-%COMP%] {
  --%NS%from: calc(41.7% + 110px);
  opacity: 0.6;
  mask: linear-gradient(90deg, transparent var(--%NS%from), #000 calc(var(--%NS%from) + 34%));
}
@media (width < 800px) {
  .beside-path[_ngcontent-%COMP%] {
    --%NS%from: 76px;
  }
}

.light[_ngcontent-%COMP%], .stars[_ngcontent-%COMP%] {
  position: fixed;
  z-index: -1;
  inset: 0;
}

[data-feel=lumen][_nghost-%COMP%]   .light[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .light[_ngcontent-%COMP%] {
  display: block;
  background: var(--%NS%stars), radial-gradient(380px at var(--%NS%x, 70%) var(--%NS%y, 30%), color-mix(in srgb, var(--%NS%light-2) 70%, transparent), transparent), radial-gradient(520px at calc(var(--%NS%x, 70%) + 160px) calc(var(--%NS%y, 30%) + 60px), color-mix(in srgb, var(--%NS%light-1) 50%, transparent), transparent);
}
@media (prefers-reduced-motion: reduce) {
  [data-feel=lumen][_nghost-%COMP%]   .light[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .light[_ngcontent-%COMP%] {
    --%NS%x: 70% !important;
    --%NS%y: 30% !important;
  }
}


[data-feel=lumen][_nghost-%COMP%]   .stars[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .stars[_ngcontent-%COMP%] {
  display: block;
  background: var(--%NS%bright-stars);
}
@media (prefers-reduced-motion: no-preference) {
  [data-feel=lumen][_nghost-%COMP%]   .stars[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .stars[_ngcontent-%COMP%] {
    animation: _ngcontent-%COMP%_twinkle 4.5s ease-in-out infinite alternate;
  }
}

@keyframes _ngcontent-%COMP%_twinkle {
  from {
    opacity: 0.35;
  }
}`]})};export{c as i,Z as n,s as r,$ as t};