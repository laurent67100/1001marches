import{n as e}from"./country-route-CLE-3ffb.js";import{$ as u,F as x,G as r,K as m,M as a,O,W as s,Y as c,at as l,b,d,dt as f,ft as p,h,i,it as g,j as _,mt as v,tt as y}from"./index-5gvZHIsh.js";import{t}from"./kinds-5CsxMHbv.js";import{n}from"./countries-V3qOgsKD.js";var S=e=>[`/lieux`,e],C=(e,u)=>u.slug,w=(e,u)=>u.name;function T(e,u){if(e&1&&(m(0,`p`),f(1),r()),e&2){let e=u.$implicit;O(),v(``,e.name,` : `,e.text)}}function E(e,x){if(e&1&&(m(0,`li`)(1,`a`,3)(2,`div`,4),s(3,`img`,5),r(),m(4,`div`)(5,`p`,6),f(6),r(),m(7,`h2`),f(8),r(),l(9,T,2,2,`p`,null,w),r()()()),e&2){let e=x.$implicit,r=x.$index,m=c(2);O(),u(`routerLink`,y(5,S,e.slug)),O(2),u(`ngSrc`,e.cover.name)(`priority`,r===0),O(3),p(m.kinds[e.kind].name),O(2),p(e.name),O(),g(e.facts)}}function D(e,u){e&1&&(m(0,`div`,0)(1,`h1`,1),f(2),r(),m(3,`a`,2),f(4,`Tous les pays`),r()(),m(5,`ul`),l(6,E,11,7,`li`,null,C),r()),e&2&&(O(2),p(u.name),O(4),g(u.places))}var o=class e{country=h.required();kinds=t;shown=b(()=>n(this.country()));static ɵfac=function(u){return new(u||e)};static ɵcmp=x({type:e,selectors:[[`app-country-panel`]],inputs:{country:[1,`country`]},decls:1,vars:1,consts:[[1,`top`],[`id`,`panel-title`],[`routerLink`,`/carte`,1,`all`],[3,`routerLink`],[1,`photo`],[`alt`,``,`fill`,``,`sizes`,`112px`,3,`ngSrc`,`priority`],[1,`kind`]],template:function(e,u){if(e&1&&a(0,D,8,1),e&2){let e;_((e=u.shown())?0:-1,e)}},dependencies:[d,i],styles:[`
[_nghost-%COMP%] {
  display: grid;
  gap: 14px;
}

h1[_ngcontent-%COMP%] {
  font-size: 1.9rem;
}

.top[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.top[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {
  font-size: 1.7rem;
}

.all[_ngcontent-%COMP%] {
  display: grid;
  flex: none;
  align-items: center;
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid var(--%NS%line);
  border-radius: 99px;
  background: var(--%NS%card);
  font-weight: var(--%NS%label);
  text-decoration: none;
}
.all[_ngcontent-%COMP%]:hover {
  text-decoration: underline;
}
[data-feel=journal][_nghost-%COMP%]   .all[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   .all[_ngcontent-%COMP%] {
  border: 2px solid var(--%NS%ink);
  border-radius: 255px 18px 225px 18px/18px 225px 18px 255px;
}
[data-feel=glass][_nghost-%COMP%]   .all[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .all[_ngcontent-%COMP%] {
  border-color: transparent;
  box-shadow: var(--%NS%rim);
}
[data-feel=album][_nghost-%COMP%]   .all[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .all[_ngcontent-%COMP%] {
  border-color: transparent;
  box-shadow: var(--%NS%rim);
}
[data-feel=lumen][_nghost-%COMP%]   .all[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .all[_ngcontent-%COMP%] {
  position: relative;
  isolation: isolate;
}
[data-feel=lumen][_nghost-%COMP%]   .all[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   .all[_ngcontent-%COMP%]::before {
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
  [data-feel=lumen][_nghost-%COMP%]   .all[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   .all[_ngcontent-%COMP%]::before {
    transition: opacity 0.5s;
  }
}
@media (prefers-reduced-motion: reduce) {
  [data-feel=lumen][_nghost-%COMP%]   .all[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   .all[_ngcontent-%COMP%]::before {
    background-position-x: 0;
  }
}
@media (hover: hover) {
  [data-feel=lumen][_nghost-%COMP%]   .all[_ngcontent-%COMP%]:hover::before, [data-feel=lumen]   [_nghost-%COMP%]   .all[_ngcontent-%COMP%]:hover::before, [data-feel=lumen][_nghost-%COMP%]   .all[_ngcontent-%COMP%]:focus-visible::before, [data-feel=lumen]   [_nghost-%COMP%]   .all[_ngcontent-%COMP%]:focus-visible::before {
    opacity: 50%;
  }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  [data-feel=lumen][_nghost-%COMP%]   .all[_ngcontent-%COMP%]:hover::before, [data-feel=lumen]   [_nghost-%COMP%]   .all[_ngcontent-%COMP%]:hover::before, [data-feel=lumen][_nghost-%COMP%]   .all[_ngcontent-%COMP%]:focus-visible::before, [data-feel=lumen]   [_nghost-%COMP%]   .all[_ngcontent-%COMP%]:focus-visible::before {
    animation: _ngcontent-%COMP%_pass 1.3s linear infinite;
  }
}
@media (hover: hover) {
  [data-feel=lumen][_nghost-%COMP%]   .all[_ngcontent-%COMP%]:focus-visible:not(:hover)::before, [data-feel=lumen]   [_nghost-%COMP%]   .all[_ngcontent-%COMP%]:focus-visible:not(:hover)::before {
    animation-iteration-count: 1.56;
    animation-fill-mode: forwards;
  }
}

p[_ngcontent-%COMP%] {
  text-wrap: pretty;
}

ul[_ngcontent-%COMP%] {
  display: grid;
  gap: 14px;
}

li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: 112px 1fr;
  gap: 14px;
  align-items: center;
  border-radius: var(--%NS%radius);
  line-height: 1.35;
  text-decoration: none;
}
li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover   h2[_ngcontent-%COMP%] {
  text-decoration: underline;
}

.photo[_ngcontent-%COMP%] {
  position: relative;
  overflow: hidden;
  height: 104px;
  border-radius: var(--%NS%radius);
}
[data-feel=journal][_nghost-%COMP%]   .photo[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   .photo[_ngcontent-%COMP%] {
  border: 10px solid var(--%NS%print);
  border-radius: 2px;
  box-shadow: 0 3px 14px var(--%NS%print-shadow);
  border-width: 5px;
}

h2[_ngcontent-%COMP%] {
  margin: 1px 0 4px;
  font-size: 1.3rem;
}

.kind[_ngcontent-%COMP%] {
  color: var(--%NS%accent);
  font: var(--%NS%note);
  line-height: 1.2;
}

@keyframes _ngcontent-%COMP%_pass {
  to {
    background-position-x: -100%;
  }
}`]})},k=e,A=o;export{A as default,k as routeMeta};