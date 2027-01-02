import{$ as e,F as h,G as n,K as r,O as u,W as a,at as o,d,dt as c,ft as l,i,it as s,mt as f,pt as p,tt as m}from"./index-5gvZHIsh.js";import{t}from"./countries-V3qOgsKD.js";import{t as g}from"./share-tags-DbxJz5aK.js";var _=e=>[`/pays`,e],v=(e,h)=>h.slug;function y(h,o){if(h&1&&(r(0,`li`)(1,`a`,1)(2,`div`,2),a(3,`img`,3),n(),r(4,`div`)(5,`h2`),c(6),n(),r(7,`p`),c(8),n()()()()),h&2){let h=o.$implicit,n=o.$index;u(),e(`routerLink`,m(5,_,h.slug)),u(2),e(`ngSrc`,h.places[0].cover.name)(`priority`,n===0),u(3),l(h.name),u(2),p(` `,h.places.length>1?h.places.length+` lieux`:h.places[0].name,` `)}}var b=class e{countries=t;placeCount=t.flatMap(({places:e})=>e).length;static ɵfac=function(h){return new(h||e)};static ɵcmp=h({type:e,selectors:[[`app-countries-panel`]],decls:7,vars:2,consts:[[`id`,`panel-title`],[3,`routerLink`],[1,`photo`],[`alt`,``,`fill`,``,`sizes`,`112px`,3,`ngSrc`,`priority`]],template:function(e,h){e&1&&(r(0,`h1`,0),c(1,`Où partir ?`),n(),r(2,`p`),c(3),n(),r(4,`ul`),o(5,y,9,7,`li`,null,v),n()),e&2&&(u(3),f(` `,h.placeCount,` lieux dans `,h.countries.length,` pays. Choisissez un pays, ici ou sur la carte.
`),u(2),s(h.countries))},dependencies:[d,i],styles:[`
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
}`]})},x=t[0]?.places[0],S={title:`La carte | 1001 Marches`,meta:x&&g({title:`La carte`,text:`Partir d’un pays : ${t.map(({name:e})=>e).join(`, `)}.`,path:`carte`,place:x})},C=b;export{C as default,S as routeMeta};