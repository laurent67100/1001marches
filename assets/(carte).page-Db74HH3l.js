import{$,A as t,Ct as D,E,F,G,K,M,Mt as B,Nt as H,O,Ot as y,S,Tt as p,W,Y,a,at as _,b,c as ee,d,dt as m,ft as x,i,it as C,j,jt as T,k,l as te,n,nt as r,o,st as A,ut as w,v,wt as N,xt as P,yt as f}from"./index-5gvZHIsh.js";import{i as I,n as L,t as R}from"./backdrop.component-BtrS4X7p.js";import{a as z,c,i as V,l,o as U,s,t as g,u}from"./countries-V3qOgsKD.js";import{t as q}from"./country-route-CLE-3ffb.js";var J=[`panel`],h=[`free`],X=(e,t)=>t.id;function Z(e,t){e&1&&(y(),K(0,`svg`,5)(1,`g`),W(2,`use`,9)(3,`use`,10)(4,`use`,11),G()()),e&2&&(O(),w(`translate`,t.x+`px `+t.y+`px`)(`scale`,t.scale)(`--%NS%unit`,1/t.scale,`px`))}function ne(e,t){if(e&1&&W(0,`img`,13),e&2){let e=Y().$implicit;$(`ngSrc`,e.photo)}}function re(e,t){if(e&1&&(K(0,`span`,14),m(1),G()),e&2){let e=Y().$implicit;O(),x(e.count)}}function ie(e,t){if(e&1&&(K(0,`span`),m(1),G()),e&2){let e=t.$implicit;O(),x(e)}}function ae(e,t){if(e&1&&(K(0,`span`,15),_(1,ie,2,1,`span`,null,A),G()),e&2){let e=Y().$implicit;k(`data-side`,e.side),O(),C(e.lines)}}function oe(e,D){if(e&1&&(K(0,`li`)(1,`a`,12),M(2,ne,1,1,`img`,13),G(),M(3,re,2,1,`span`,14),M(4,ae,3,1,`span`,15),G()),e&2){let e=D.$implicit,E=Y();w(`translate`,e.x+`px `+e.y+`px`),t(`shown`,e.shown),O(),$(`routerLink`,e.link),k(`aria-label`,e.label)(`aria-current`,e.id===E.comingFrom()||null),O(),j(e.shown?2:-1),O(),j(e.count>1?3:-1),O(),j(e.side?4:-1)}}var Q=g.flatMap(({slug:e,name:t,places:[D,...E]})=>{let F=[D,...E].map(t=>({id:t.slug,lines:U(t.name),label:t.name,link:[`/lieux`,t.slug],photo:t.cover.name,count:0,shownWith:e,at:l(t.position)})),G=F.length;return[{id:`pays-${e}`,lines:U(t),label:`${t}, ${G} ${G>1?`lieux`:`lieu`}`,link:[`/pays`,e],photo:D.cover.name,count:G,shownWith:void 0,at:s(F.map(({at:e})=>e))},...F]}),e=class e{activatedRoute=N(a);lookedAt=N(I).place;panel=v(`panel`);free=v.required(`free`);country=n(N(ee).events.pipe(B(e=>e instanceof o),T(()=>{let e=this.panel();e&&(e.nativeElement.scrollTop=0)}),H(()=>this.shownCountry())),{initialValue:this.shownCountry()});comingFrom=p(void 0);room=p(void 0);smallPins=p(!1);frame=b(()=>{let e=this.room();if(!e)return;let t=this.country()?.slug,D=Q.filter(({shownWith:e})=>e===t).map(({at:e})=>e);return V(D,e,t?110:600)});pins=b(()=>{let[e,t]=[this.room(),this.frame()];if(!e||!t)return[];let D=this.country()?.slug,E=Q.filter(({shownWith:e})=>e===D),[F,G]=this.smallPins()?[52,7.5]:[66,8.5],K=u(E.map(({at:e})=>z(e,t)),F+4,e),M=c(K.map((e,t)=>{let D=E[t]?.lines??[],F=Math.max(...D.map(({length:e})=>e));return{...e,name:{width:F*G+18,height:D.length*20+6}}}),F,e);return Q.map(e=>{let D=E.indexOf(e),F=K[D]??z(e.at,t);return{...e,...F,shown:D>=0,side:M[D]}})});photo=b(()=>{let e=(this.country()??g[0])?.places;return(e?.find(({slug:e})=>e===this.lookedAt())??e?.[0])?.cover.name??``});constructor(){D(()=>{let e=this.country()?.places,t=S(this.lookedAt),D=e?.some(({slug:e})=>e===t);this.comingFrom.set(D?t:void 0),D||this.lookedAt.set(e?.[0].slug)});let e=!0;D(()=>{this.country(),e||S(this.panel)?.nativeElement.focus({preventScroll:!0}),e=!1});let t=N(P);E(()=>{let e=this.free().nativeElement,D=window.matchMedia(`(width < 800px)`),E=new ResizeObserver(()=>{this.smallPins.set(D.matches),this.room.set({width:e.clientWidth,height:e.clientHeight})});E.observe(e),t.onDestroy(()=>E.disconnect())})}shownCountry(){let e=this.activatedRoute.snapshot;for(;e.firstChild;)e=e.firstChild;return q(e)}static ɵfac=function(t){return new(t||e)};static ɵcmp=F({type:e,selectors:[[`app-map-page`]],viewQuery:function(e,t){e&1&&f(t.panel,J,5)(t.free,h,5),e&2&&r(2)},decls:12,vars:2,consts:[[`free`,``],[`panel`,``],[3,`photo`],[`view`,`map`],[1,`map`],[`aria-hidden`,`true`],[`aria-label`,`Sur la carte`],[3,`shown`,`translate`],[`tabindex`,`-1`,`aria-labelledby`,`panel-title`],[`href`,`world.svg#land`,1,`land`],[`href`,`world.svg#visited`,1,`visited`],[`href`,`world.svg#borders`,1,`borders`],[3,`routerLink`],[`alt`,``,`fill`,``,`sizes`,`80px`,3,`ngSrc`],[`aria-hidden`,`true`,1,`count`],[`aria-hidden`,`true`,1,`name`]],template:function(e,t){if(e&1&&(W(0,`app-backdrop`,2)(1,`app-site-header`,3),K(2,`main`)(3,`div`,4),M(4,Z,5,6,`svg`,5),K(5,`ul`,6,0),_(7,oe,5,10,`li`,7,X),G()(),K(9,`section`,8,1),W(11,`router-outlet`),G()()),e&2){let e;$(`photo`,t.photo()),O(4),j((e=t.frame())?4:-1,e),O(3),C(t.pins())}},dependencies:[R,d,i,te,L],styles:[`
main[_ngcontent-%COMP%] {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 40px;
  height: calc(100svh - var(--%NS%header));
  min-height: 540px;
  padding: 18px var(--%NS%side) 18px 0;
  overflow: hidden;
}
@media (width < 800px) {
  main[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr;
    gap: 0;
    height: auto;
    min-height: calc(100svh - var(--%NS%header) - var(--%NS%tabs));
    padding: 0;
    overflow: visible;
  }
}


.map[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: var(--%NS%sea);
}
@media (width < 800px) {
  .map[_ngcontent-%COMP%] {
    position: relative;
    height: 46svh;
    min-height: 290px;
  }
}

svg[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

g[_ngcontent-%COMP%] {
  transform-origin: 0 0;
  stroke-width: var(--%NS%unit);
}

.land[_ngcontent-%COMP%] {
  fill: var(--%NS%land);
}

.visited[_ngcontent-%COMP%] {
  fill: var(--%NS%visited);
}

.borders[_ngcontent-%COMP%] {
  fill: none;
  stroke: var(--%NS%borders);
}

ul[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0 calc(420px + var(--%NS%side)) 0 0;
}
@media (width < 800px) {
  ul[_ngcontent-%COMP%] {
    
    inset: 0 0 18px;
  }
}

li[_ngcontent-%COMP%] {
  position: absolute;
  top: 0;
  left: 0;
  visibility: hidden;
  opacity: 0;
}
li.shown[_ngcontent-%COMP%] {
  visibility: visible;
  opacity: 1;
}
li[_ngcontent-%COMP%]:hover, li[_ngcontent-%COMP%]:focus-within {
  z-index: 1;
}


@media (prefers-reduced-motion: no-preference) {
  g[_ngcontent-%COMP%] {
    transition: translate 0.9s ease-in-out, scale 0.9s ease-in-out, stroke-width 0.9s ease-in-out;
  }
  li[_ngcontent-%COMP%] {
    transition: translate 0.9s ease-in-out, opacity 0.3s;
  }
  li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
    transition: scale 0.2s;
  }
}
li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
  position: absolute;
  width: 60px;
  height: 60px;
  margin: -30px;
  border: 3px solid var(--%NS%solid, var(--%NS%pin));
  border-radius: 50%;
  background: var(--%NS%visited);
  box-shadow: 0 0 0 3px var(--%NS%ink);
}
li[_ngcontent-%COMP%]   a[aria-current][_ngcontent-%COMP%] {
  box-shadow: 0 0 0 3px var(--%NS%ink), 0 0 0 7px var(--%NS%solid, var(--%NS%pin)), 0 0 0 9px var(--%NS%ink);
}
li[_ngcontent-%COMP%]   a[aria-current][_ngcontent-%COMP%]    ~ .name[_ngcontent-%COMP%] {
  background: var(--%NS%teal);
  color: var(--%NS%on-teal);
}
li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {
  scale: 1.14;
}
li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:focus-visible {
  outline-offset: 5px;
}
@media (width < 800px) {
  li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
    width: 46px;
    height: 46px;
    margin: -23px;
  }
}

img[_ngcontent-%COMP%] {
  border-radius: 50%;
}

.count[_ngcontent-%COMP%] {
  position: absolute;
  top: -36px;
  left: 12px;
  min-width: 26px;
  border-radius: 99px;
  color: var(--%NS%solid, var(--%NS%pin));
  background: var(--%NS%ink);
  font: 700 0.875rem/26px var(--%NS%font-body);
  text-align: center;
  pointer-events: none;
}
@media (width < 800px) {
  .count[_ngcontent-%COMP%] {
    top: -31px;
    left: 8px;
  }
}

.name[_ngcontent-%COMP%] {
  position: absolute;
  top: 0;
  left: 39px;
  display: grid;
  width: max-content;
  padding: 3px 9px;
  border-radius: 12px;
  background: var(--%NS%solid, var(--%NS%card));
  box-shadow: 0 1px 6px var(--%NS%shadow);
  font-weight: 700;
  line-height: 20px;
  translate: 0 -50%;
  pointer-events: none;
}
.name[data-side=left][_ngcontent-%COMP%] {
  right: 39px;
  left: auto;
}
.name[data-side=below][_ngcontent-%COMP%], .name[data-side=above][_ngcontent-%COMP%] {
  top: 37px;
  left: 0;
  text-align: center;
  translate: -50%;
}
.name[data-side=above][_ngcontent-%COMP%] {
  top: auto;
  bottom: 37px;
}
@media (width < 800px) {
  .name[_ngcontent-%COMP%] {
    left: 32px;
    font-size: 0.875rem;
  }
  .name[data-side=left][_ngcontent-%COMP%] {
    right: 32px;
  }
  .name[data-side=below][_ngcontent-%COMP%] {
    top: 30px;
    left: 0;
  }
  .name[data-side=above][_ngcontent-%COMP%] {
    bottom: 30px;
    left: 0;
  }
}

section[_ngcontent-%COMP%] {
  --%NS%scroll-thumb: color-mix(in srgb, var(--%NS%accent) 38%, transparent);
  --%NS%corner: 20px;
  position: relative;
  grid-column: 2;
  align-self: start;
  max-height: 100%;
  overflow: auto;
  padding: 20px;
  border-radius: var(--%NS%corner) var(--%NS%corner) var(--%NS%bottom-corner, var(--%NS%corner)) var(--%NS%bottom-corner, var(--%NS%corner));
  background: var(--%NS%card);
  box-shadow: 0 10px 40px var(--%NS%shadow);
  
}
section[_ngcontent-%COMP%]:focus {
  outline: none;
}
[data-feel=journal][_nghost-%COMP%]   section[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   section[_ngcontent-%COMP%] {
  --%NS%corner: 4px;
  border: 2px solid var(--%NS%ink);
}
[data-feel=glass][_nghost-%COMP%]   section[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   section[_ngcontent-%COMP%] {
  --%NS%corner: 26px;
}
@media not (prefers-reduced-transparency: reduce) {
  [data-feel=glass][_nghost-%COMP%]   section[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   section[_ngcontent-%COMP%] {
    -webkit-backdrop-filter: blur(22px) saturate(1.6);
    backdrop-filter: blur(22px) saturate(1.6);
  }
}
[data-feel=glass][_nghost-%COMP%]   section[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   section[_ngcontent-%COMP%] {
  background: var(--%NS%panel);
  box-shadow: var(--%NS%rim), var(--%NS%drop);
}
[data-feel=album][_nghost-%COMP%]   section[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   section[_ngcontent-%COMP%] {
  --%NS%corner: 26px;
}
@media not (prefers-reduced-transparency: reduce) {
  [data-feel=album][_nghost-%COMP%]   section[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   section[_ngcontent-%COMP%] {
    -webkit-backdrop-filter: blur(22px) saturate(1.6);
    backdrop-filter: blur(22px) saturate(1.6);
  }
}
[data-feel=album][_nghost-%COMP%]   section[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   section[_ngcontent-%COMP%] {
  background: var(--%NS%panel);
  box-shadow: var(--%NS%rim), var(--%NS%drop);
}
[data-feel=lumen][_nghost-%COMP%]   section[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   section[_ngcontent-%COMP%] {
  --%NS%corner: var(--%NS%frame-radius);
  isolation: isolate;
  border: 0;
  border-radius: var(--%NS%frame-radius);
  background: radial-gradient(75% 62% at 18% 112%, color-mix(in srgb, var(--%NS%light-1) var(--%NS%light-at-rest), transparent), transparent), radial-gradient(75% 55% at 92% 114%, color-mix(in srgb, var(--%NS%light-3) var(--%NS%light-at-rest), transparent), transparent), var(--%NS%card);
  box-shadow: inset 0 0 0 var(--%NS%frame-width) var(--%NS%frame);
  padding: 28px;
}
@media (width < 800px) {
  section[_ngcontent-%COMP%] {
    --%NS%bottom-corner: 0;
    grid-column: 1;
    align-self: stretch;
    max-height: none;
    margin-top: -18px;
    padding: 22px 16px 32px;
    overflow: visible;
  }
}
section[_ngcontent-%COMP%] {
  
}
section[_ngcontent-%COMP%]::-webkit-scrollbar {
  width: 11px;
}
section[_ngcontent-%COMP%]::-webkit-scrollbar-track {
  margin: var(--%NS%corner) 0;
  background: none;
}
section[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {
  border: 3px solid transparent;
  border-radius: 99px;
  background: var(--%NS%scroll-thumb) padding-box;
}
section[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {
  background: var(--%NS%accent) padding-box;
}
@supports not selector(::-webkit-scrollbar) {
  section[_ngcontent-%COMP%] {
    scrollbar-width: thin;
    scrollbar-color: var(--%NS%scroll-thumb) transparent;
  }
}`]})};export{e as default};