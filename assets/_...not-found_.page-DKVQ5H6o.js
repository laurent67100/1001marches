import{$ as e,F as l,G as c,K as r,W as o,dt as a,i}from"./index-5gvZHIsh.js";import{d}from"./countries-V3qOgsKD.js";import{n,t}from"./backdrop.component-BtrS4X7p.js";var u=class u{photo=d.at(-1)?.cover.name??``;static ɵfac=function(e){return new(e||u)};static ɵcmp=l({type:u,selectors:[[`app-not-found-page`]],decls:9,vars:1,consts:[[3,`photo`],[`routerLink`,`/`]],template:function(l,i){l&1&&(o(0,`app-backdrop`,0)(1,`app-site-header`),r(2,`main`)(3,`h1`),a(4,`Cette page n’existe pas`),c(),r(5,`p`),a(6,`L’adresse est peut-être mal écrite, ou la page a changé de place.`),c(),r(7,`a`,1),a(8,`Retour à l’accueil`),c()()),l&2&&e(`photo`,i.photo)},dependencies:[t,i,n],styles:[`
main[_ngcontent-%COMP%] {
  display: grid;
  gap: 16px;
  justify-items: start;
  padding: clamp(44px, 7vw, 90px) var(--%NS%side);
}

h1[_ngcontent-%COMP%] {
  font-size: clamp(2rem, 5vw, 3.4rem);
}

a[_ngcontent-%COMP%] {
  padding: 12px 20px;
  border-radius: 99px;
  color: var(--%NS%on-teal);
  background: var(--%NS%teal);
  font-weight: var(--%NS%label);
}
[data-feel=lumen][_nghost-%COMP%]   a[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   a[_ngcontent-%COMP%] {
  --%NS%light-1: oklch(from var(--%NS%teal) calc(l + 0.06) calc(c * 0.9) calc(h + 36.75));
  --%NS%light-2: oklch(from var(--%NS%teal) calc(l + 0.06) calc(c * 0.9) h);
  --%NS%light-3: oklch(from var(--%NS%teal) calc(l + 0.06) calc(c * 0.8) calc(h - 105));
  position: relative;
  isolation: isolate;
}
[data-feel=lumen][_nghost-%COMP%]   a[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   a[_ngcontent-%COMP%]::before {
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
  [data-feel=lumen][_nghost-%COMP%]   a[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   a[_ngcontent-%COMP%]::before {
    transition: opacity 0.5s;
  }
}
@media (prefers-reduced-motion: reduce) {
  [data-feel=lumen][_nghost-%COMP%]   a[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   a[_ngcontent-%COMP%]::before {
    background-position-x: 0;
  }
}
@media (hover: hover) {
  [data-feel=lumen][_nghost-%COMP%]   a[_ngcontent-%COMP%]:hover::before, [data-feel=lumen]   [_nghost-%COMP%]   a[_ngcontent-%COMP%]:hover::before, [data-feel=lumen][_nghost-%COMP%]   a[_ngcontent-%COMP%]:focus-visible::before, [data-feel=lumen]   [_nghost-%COMP%]   a[_ngcontent-%COMP%]:focus-visible::before {
    opacity: 50%;
  }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  [data-feel=lumen][_nghost-%COMP%]   a[_ngcontent-%COMP%]:hover::before, [data-feel=lumen]   [_nghost-%COMP%]   a[_ngcontent-%COMP%]:hover::before, [data-feel=lumen][_nghost-%COMP%]   a[_ngcontent-%COMP%]:focus-visible::before, [data-feel=lumen]   [_nghost-%COMP%]   a[_ngcontent-%COMP%]:focus-visible::before {
    animation: _ngcontent-%COMP%_pass 1.3s linear infinite;
  }
}
@media (hover: hover) {
  [data-feel=lumen][_nghost-%COMP%]   a[_ngcontent-%COMP%]:focus-visible:not(:hover)::before, [data-feel=lumen]   [_nghost-%COMP%]   a[_ngcontent-%COMP%]:focus-visible:not(:hover)::before {
    animation-iteration-count: 1.56;
    animation-fill-mode: forwards;
  }
}

@keyframes _ngcontent-%COMP%_pass {
  to {
    background-position-x: -100%;
  }
}`]})},s={title:`Page introuvable | 1001 Marches`},f=u;export{f as default,s as routeMeta};