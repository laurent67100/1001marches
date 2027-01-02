const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/world-map.component-Bq47qBCs.js","assets/index-5gvZHIsh.js","assets/index-CodNsSuc.css","assets/countries-V3qOgsKD.js"])))=>i.map(i=>d[i]);
import{d}from"./countries-V3qOgsKD.js";import{t as e}from"./share-tags-DbxJz5aK.js";import{$,A,At as s,B,Ct as ee,Et as o,F,G,J,K,M,N,O,P as te,Q as ne,R as re,Tt as m,U,V,W,X,Y,_,_t as x,at as S,b,ct,d as ae,dt as w,ft as T,gt as oe,h,ht as D,i,it as Q,j,k,kt as Z,mt as f,nt as P,p,pt as I,q,r,tt as c,v,vt as g,wt as H,y,yt as C,z}from"./index-5gvZHIsh.js";import{i as u,n,t as se}from"./backdrop.component-BtrS4X7p.js";import{n as ce,t as le}from"./period.pipe-BkJW3_1j.js";import{t as l}from"./kinds-5CsxMHbv.js";import{n as E,t as ue}from"./timeline-BfbvHZBA.js";var de=[`strip`],et=[`item`],tt=(e,t)=>t.first;function nt(e,t){if(e&1){let e=q();B(0,`li`,null,1)(2,`button`,3),V(`click`,function(){let t=s(e).$implicit,L=Y();return Z(L.chosen.emit(t.first))}),B(3,`span`,4),w(4),z(),re(5,`span`,5),w(6),z()()}if(e&2){let e=t.$implicit,L=t.$index,R=Y();O(2),A(`reached`,L<=R.current()),k(`aria-current`,L===R.current()||null),O(2),T(e.year===R.visits()[L-1]?.year?``:e.year),O(2),I(` `,e.country,` `)}}var rt=class e{visits=h.required();reached=h.required();chosen=_();current=b(()=>this.visits().findLastIndex(({first:e})=>e<=this.reached()));strip=v.required(`strip`);items=y(`item`);constructor(){p(()=>{let e=this.strip().nativeElement,t=this.items()[this.current()]?.nativeElement;t&&(e.scrollLeft=t.offsetLeft-(e.clientWidth-t.offsetWidth)/2)})}static ɵfac=function(t){return new(t||e)};static ɵcmp=F({type:e,selectors:[[`app-country-strip`]],viewQuery:function(e,t){e&1&&C(t.strip,de,5)(t.items,et,5),e&2&&P(2)},inputs:{visits:[1,`visits`],reached:[1,`reached`]},outputs:{chosen:`chosen`},decls:5,vars:0,consts:[[`strip`,``],[`item`,``],[`aria-label`,`Aller à un pays`],[`type`,`button`,3,`click`],[1,`year`],[1,`dot`]],template:function(e,t){e&1&&(B(0,`nav`,2)(1,`ol`,null,0),S(3,nt,7,5,`li`,null,tt),z()()),e&2&&(O(3),Q(t.visits()))},styles:[`
[_nghost-%COMP%] {
  display: block;
  background: var(--%NS%card);
  border-top: 1px solid var(--%NS%line);
  --%NS%item: 122px;
  --%NS%height: 86px;
}
@media (width < 800px) {
  [_nghost-%COMP%] {
    border-top: 0;
    border-bottom: 1px solid var(--%NS%line);
    --%NS%item: 104px;
    --%NS%height: 80px;
  }
}

@media not (prefers-reduced-transparency: reduce) {
  [data-feel=glass][_nghost-%COMP%], [data-feel=glass]   [_nghost-%COMP%], [data-feel=album][_nghost-%COMP%], [data-feel=album]   [_nghost-%COMP%] {
    -webkit-backdrop-filter: blur(22px) saturate(1.6);
    backdrop-filter: blur(22px) saturate(1.6);
  }
}

ol[_ngcontent-%COMP%] {
  position: relative;
  display: flex;
  overflow-x: auto;
  
  padding: 0 calc(50% - var(--%NS%item) / 2);
  
  scroll-padding-inline: 30%;
  scrollbar-width: none;
}
@media (prefers-reduced-motion: no-preference) {
  ol[_ngcontent-%COMP%] {
    scroll-behavior: smooth;
  }
}

li[_ngcontent-%COMP%] {
  flex: none;
}

button[_ngcontent-%COMP%] {
  position: relative;
  display: grid;
  justify-items: center;
  align-content: center;
  width: var(--%NS%item);
  height: var(--%NS%height);
  padding: 0;
  border: 0;
  color: var(--%NS%soft);
  background: none;
  font: var(--%NS%label) 0.9375rem/1.2 var(--%NS%font-body);
  white-space: nowrap;
  cursor: pointer;
}
button[_ngcontent-%COMP%]:hover {
  color: var(--%NS%ink);
  text-decoration: underline;
}
button[_ngcontent-%COMP%]:focus-visible {
  outline-offset: -4px;
}
button[_ngcontent-%COMP%] {
  
}
button[_ngcontent-%COMP%]::before {
  position: absolute;
  top: calc(var(--%NS%height) / 2 - 2.5px);
  right: 0;
  left: 0;
  height: 4px;
  background: var(--%NS%line);
  content: "";
}
button.reached[_ngcontent-%COMP%]::before {
  background: var(--%NS%teal);
}
button[aria-current][_ngcontent-%COMP%]::before {
  background: linear-gradient(90deg, var(--%NS%teal) 50%, var(--%NS%line) 0);
}
button[aria-current][_ngcontent-%COMP%] {
  color: var(--%NS%ink);
  font-weight: var(--%NS%label-strong);
}

li[_ngcontent-%COMP%]:first-child   button[_ngcontent-%COMP%]::before {
  left: 50%;
}

li[_ngcontent-%COMP%]:last-child   button[_ngcontent-%COMP%]::before {
  right: 50%;
}

.year[_ngcontent-%COMP%] {
  height: 18px;
  color: var(--%NS%ink);
  font: 700 0.8125rem/18px var(--%NS%font-head);
}
[data-feel=journal][_nghost-%COMP%]   .year[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   .year[_ngcontent-%COMP%] {
  font-family: var(--%NS%font-body);
}
[data-feel=album][_nghost-%COMP%]   .year[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .year[_ngcontent-%COMP%] {
  font-family: var(--%NS%font-body);
}

.dot[_ngcontent-%COMP%] {
  z-index: 1;
  width: 14px;
  height: 14px;
  margin: 5px 0 6px;
  border: 3px solid var(--%NS%line);
  border-radius: 50%;
  background: var(--%NS%solid, var(--%NS%card));
}
.reached[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {
  border-color: var(--%NS%ink);
  background: var(--%NS%teal);
}
[aria-current][_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {
  scale: 1.5;
}`]})},it=class e{newestFirst=m(!0);static ɵfac=function(t){return new(t||e)};static ɵprov=o({token:e,factory:e.ɵfac,providedIn:`root`})},at=[`dot`],ot=[`item`],st=[`link`],ie=()=>[r(()=>import(`./world-map.component-Bq47qBCs.js`).then(e=>()=>e.WorldMap),__vite__mapDeps([0,1,2,3]))],lt=e=>[`/lieux`,e],ut=(e,t)=>t.place.slug,dt=(e,t)=>t.name;function a(e,t){if(e&1&&W(0,`app-world-map`,11),e&2){let e=Y();$(`places`,e.places())(`reached`,e.reached())}}function en(e,t){e&1&&W(0,`div`,12)}function tn(e,t){if(e&1&&(K(0,`h2`),w(1),G()),e&2){let e=Y().$implicit;O(),T(e.year)}}function nn(e,t){if(e&1&&(K(0,`li`),w(1),G()),e&2){let e=t.$implicit;O(),f(``,e.name,` : `,e.text)}}function rn(e,t){if(e&1&&(K(0,`li`,null,0),M(2,tn,2,1,`h2`),W(3,`div`,13,1),K(5,`a`,14,2)(7,`div`,15),W(8,`img`,16),G(),K(9,`div`,17)(10,`p`,18),w(11),X(12,`period`),G(),K(13,`h3`),w(14),G(),K(15,`p`,19),w(16),G(),K(17,`ul`),S(18,nn,2,2,`li`,null,dt),G()()()()),e&2){let e=t.$implicit,L=t.$index,R=Y();O(2),j(e.year?2:-1),O(),A(`reached`,L<=R.reached()),O(2),$(`id`,e.place.slug)(`routerLink`,c(16,lt,e.place.slug)),O(3),$(`ngSrc`,e.place.cover.name)(`alt`,e.place.cover.alt)(`priority`,e.place.slug===R.newest),O(3),D(` `,e.kind,`, `,e.place.country,`, `,ne(12,13,e.place.start,e.place.end),` `),O(3),T(e.place.name),O(2),T(e.place.summary),O(2),Q(e.place.facts)}}var t=class e{newestFirst=H(it).newestFirst;places=b(()=>this.newestFirst()?d.toReversed():d);visits=b(()=>ue(this.places()));entries=b(()=>this.places().map((e,t,L)=>{let R=L[t-1],s=E(e);return{place:e,kind:l[e.kind].name,year:R&&E(R)===s?void 0:s}}));newest=d.at(-1)?.slug;reached=m(0);traveller=b(()=>{let e=this.places()[this.reached()];return e?l[e.kind].traveller:`hiker`});lookedAt=b(()=>this.places()[this.reached()]?.cover.name??``);dots=y(`dot`);items=y(`item`);links=y(`link`);atStart=m(!0);constructor(){let{place:e}=H(u);ee(()=>e.set(this.atStart()?void 0:this.places()[this.reached()]?.slug))}noticeStart(){this.atStart.set(window.scrollY===0)}turnRound(e){this.newestFirst.set(e),window.scrollTo(0,0)}goTo(e){let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;this.items()[e]?.nativeElement.scrollIntoView({behavior:t?`instant`:`smooth`}),this.links()[e]?.nativeElement.focus({preventScroll:!0})}static ɵfac=function(t){return new(t||e)};static ɵcmp=F({type:e,selectors:[[`app-timeline-page`]],viewQuery:function(e,t){e&1&&C(t.dots,at,5)(t.items,ot,5)(t.links,st,5),e&2&&P(3)},hostBindings:function(e,t){e&1&&J(`scroll`,function(){return t.noticeStart()},ct)},decls:21,vars:8,consts:[[`item`,``],[`dot`,``],[`link`,``],[`besidePath`,``,3,`photo`],[`view`,`timeline`],[1,`side`],[3,`chosen`,`visits`,`reached`],[1,`way`],[`role`,`group`,`aria-label`,`Ordre`,1,`order`],[`type`,`button`,3,`click`],[3,`reachedChange`,`dots`,`traveller`,`reached`],[1,`map`,3,`places`,`reached`],[1,`map`],[1,`dot`],[3,`id`,`routerLink`],[1,`photo`],[`fill`,``,`sizes`,`(width < 800px) 90vw, 55vw`,3,`ngSrc`,`alt`,`priority`],[1,`text`],[1,`kind`],[1,`summary`]],template:function(e,t){e&1&&(W(0,`app-backdrop`,3)(1,`app-site-header`,4),K(2,`main`)(3,`div`,5),U(4,a,1,2)(5,en,1,0),N(6,4,ie,null,5),te(0,-1),K(8,`app-country-strip`,6),J(`chosen`,function(e){return t.goTo(e)}),G()(),K(9,`div`,7)(10,`h1`),w(11,`Une longue marche, lieu après lieu`),G(),K(12,`div`,8)(13,`button`,9),J(`click`,function(){return t.turnRound(!0)}),w(14,` Les plus récents d’abord `),G(),K(15,`button`,9),J(`click`,function(){return t.turnRound(!1)}),w(16,` Depuis le début `),G()(),K(17,`ol`),S(18,rn,20,18,`li`,null,ut),G(),K(20,`app-drawn-line`,10),x(`reachedChange`,function(e){return oe(t.reached,e)||(t.reached=e),e}),G()()()),e&2&&($(`photo`,t.lookedAt()),O(8),$(`visits`,t.visits())(`reached`,t.reached()),O(5),k(`aria-pressed`,t.newestFirst()),O(2),k(`aria-pressed`,!t.newestFirst()),O(3),Q(t.entries()),O(2),$(`dots`,t.dots())(`traveller`,t.traveller()),g(`reached`,t.reached))},dependencies:[se,rt,ce,ae,i,n,le],styles:[`
main[_ngcontent-%COMP%] {
  
  --%NS%margin: 100px;
  display: grid;
  grid-template-columns: 5fr 7fr;
}
@media (width < 800px) {
  main[_ngcontent-%COMP%] {
    --%NS%margin: 60px;
    grid-template-columns: 1fr;
  }
}

app-site-header[_ngcontent-%COMP%] {
  display: block;
}
@media (width >= 800px) {
  app-site-header[_ngcontent-%COMP%] {
    position: sticky;
    z-index: 20;
    top: 0;
  }
}

.side[_ngcontent-%COMP%] {
  position: sticky;
  z-index: 5;
  top: 0;
}
@media (width >= 800px) {
  .side[_ngcontent-%COMP%] {
    top: var(--%NS%header);
    display: grid;
    grid-template-rows: 1fr auto;
    height: calc(100svh - var(--%NS%header));
    
    --%NS%melt: linear-gradient(90deg, #000 70%, #000a 84%, #0003 95%, transparent);
    mask: var(--%NS%melt);
    

  }
  [data-feel=glass][_nghost-%COMP%]   .side[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .side[_ngcontent-%COMP%] {
    mask: none;
  }
  [data-feel=glass][_nghost-%COMP%]   .side[_ngcontent-%COMP%]   .map[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .side[_ngcontent-%COMP%]   .map[_ngcontent-%COMP%] {
    mask: var(--%NS%melt);
  }
  [data-feel=glass][_nghost-%COMP%]   .side[_ngcontent-%COMP%]   app-country-strip[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .side[_ngcontent-%COMP%]   app-country-strip[_ngcontent-%COMP%] {
    position: absolute;
    inset: auto 0 0;
    border: 0;
    mask: var(--%NS%melt), linear-gradient(90deg, transparent, #000 16%);
    mask-composite: intersect;
  }
  [data-feel=album][_nghost-%COMP%]   .side[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .side[_ngcontent-%COMP%] {
    mask: none;
  }
  [data-feel=album][_nghost-%COMP%]   .side[_ngcontent-%COMP%]   .map[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .side[_ngcontent-%COMP%]   .map[_ngcontent-%COMP%] {
    mask: var(--%NS%melt);
  }
  [data-feel=album][_nghost-%COMP%]   .side[_ngcontent-%COMP%]   app-country-strip[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .side[_ngcontent-%COMP%]   app-country-strip[_ngcontent-%COMP%] {
    position: absolute;
    inset: auto 0 0;
    border: 0;
    mask: var(--%NS%melt), linear-gradient(90deg, transparent, #000 16%);
    mask-composite: intersect;
  }
}

.map[_ngcontent-%COMP%] {
  background: var(--%NS%sea);
}
@media (width < 800px) {
  .map[_ngcontent-%COMP%] {
    display: none;
  }
}

.way[_ngcontent-%COMP%] {
  --%NS%behind: var(--%NS%background);
  position: relative;
  isolation: isolate;
  padding: 44px var(--%NS%side) 40vh 0;
}
@media (width < 800px) {
  .way[_ngcontent-%COMP%] {
    padding: 26px 0 40px;
  }
}

h1[_ngcontent-%COMP%] {
  max-width: 15em;
  padding: 0 0 20px var(--%NS%margin);
  font-size: clamp(2.2rem, 3.6vw, 3.6rem);
}
[data-feel=journal][_nghost-%COMP%]   h1[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   h1[_ngcontent-%COMP%] {
  font-size: clamp(1.75rem, 3.6vw, 3.6rem);
}
[data-feel=album][_nghost-%COMP%]   h1[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   h1[_ngcontent-%COMP%] {
  font-size: clamp(1.82rem, 3.75vw, 3.75rem);
}
@media (width < 800px) {
  h1[_ngcontent-%COMP%] {
    padding: 0 16px 16px var(--%NS%margin);
    font-size: 1.75rem;
  }
}

.order[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0 0 36px var(--%NS%margin);
}
.order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid var(--%NS%line);
  border-radius: 99px;
  color: var(--%NS%ink);
  background: var(--%NS%card);
  font: var(--%NS%label) 1rem/1.4 var(--%NS%font-body);
  cursor: pointer;
}
.order[_ngcontent-%COMP%]   button[aria-pressed=true][_ngcontent-%COMP%] {
  border-color: var(--%NS%teal);
  color: var(--%NS%on-teal);
  background: var(--%NS%teal);
}
[data-feel=journal][_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  border: 2px solid var(--%NS%ink);
  border-radius: 255px 18px 225px 18px/18px 225px 18px 255px;
}
[data-feel=glass][_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  border-color: transparent;
  box-shadow: var(--%NS%rim);
}
[data-feel=album][_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  border-color: transparent;
  box-shadow: var(--%NS%rim);
}
[data-feel=lumen][_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  position: relative;
  isolation: isolate;
}
[data-feel=lumen][_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]::before {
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
  [data-feel=lumen][_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]::before {
    transition: opacity 0.5s;
  }
}
@media (prefers-reduced-motion: reduce) {
  [data-feel=lumen][_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]::before {
    background-position-x: 0;
  }
}
@media (hover: hover) {
  [data-feel=lumen][_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover::before, [data-feel=lumen]   [_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover::before, [data-feel=lumen][_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible::before, [data-feel=lumen]   [_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible::before {
    opacity: 50%;
  }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  [data-feel=lumen][_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover::before, [data-feel=lumen]   [_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover::before, [data-feel=lumen][_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible::before, [data-feel=lumen]   [_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible::before {
    animation: _ngcontent-%COMP%_pass 1.3s linear infinite;
  }
}
@media (hover: hover) {
  [data-feel=lumen][_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible:not(:hover)::before, [data-feel=lumen]   [_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible:not(:hover)::before {
    animation-iteration-count: 1.56;
    animation-fill-mode: forwards;
  }
}
[data-feel=lumen][_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[aria-pressed=true][_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .order[_ngcontent-%COMP%]   button[aria-pressed=true][_ngcontent-%COMP%] {
  --%NS%light-1: oklch(from var(--%NS%teal) calc(l + 0.06) calc(c * 0.9) calc(h + 36.75));
  --%NS%light-2: oklch(from var(--%NS%teal) calc(l + 0.06) calc(c * 0.9) h);
  --%NS%light-3: oklch(from var(--%NS%teal) calc(l + 0.06) calc(c * 0.8) calc(h - 105));
}
@media (width < 800px) {
  .order[_ngcontent-%COMP%] {
    padding: 0 16px 24px var(--%NS%margin);
  }
  .order[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
    padding: 0 14px;
    font-size: 0.9375rem;
  }
}

ol[_ngcontent-%COMP%]    > li[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: var(--%NS%margin) 1fr;
  align-items: start;
  margin-bottom: 14vh;
  scroll-margin-top: 6px;
}
@media (width < 800px) {
  ol[_ngcontent-%COMP%]    > li[_ngcontent-%COMP%] {
    margin-bottom: 56px;
  }
}

h2[_ngcontent-%COMP%] {
  grid-column: 2;
  padding-bottom: 28px;
  color: var(--%NS%accent);
  font: var(--%NS%year);
}
[data-feel=glass][_nghost-%COMP%]   h2[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   h2[_ngcontent-%COMP%] {
  color: var(--%NS%ink);
}
[data-feel=album][_nghost-%COMP%]   h2[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   h2[_ngcontent-%COMP%] {
  color: var(--%NS%ink);
}
@media (width < 800px) {
  h2[_ngcontent-%COMP%] {
    padding-bottom: 18px;
  }
}

.dot[_ngcontent-%COMP%] {
  grid-column: 1;
  width: 22px;
  height: 22px;
  margin: 36px 0 0 24px;
  border: 4px solid var(--%NS%teal);
  border-radius: 50%;
  background: var(--%NS%dot);
}
.dot.reached[_ngcontent-%COMP%] {
  border-color: var(--%NS%ink);
  background: var(--%NS%teal);
}
li[_ngcontent-%COMP%]:nth-child(even)    > .dot[_ngcontent-%COMP%] {
  margin-left: 52px;
}
@media (width < 800px) {
  .dot[_ngcontent-%COMP%] {
    margin: 28px 0 0 17px;
  }
  li[_ngcontent-%COMP%]:nth-child(even)    > .dot[_ngcontent-%COMP%] {
    margin-left: 14px;
  }
}

a[_ngcontent-%COMP%] {
  display: grid;
  gap: 16px;
  
  scroll-margin-top: 20px;
  text-decoration: none;
}
[data-feel=glass][_nghost-%COMP%]   a[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   a[_ngcontent-%COMP%] {
  border-radius: 30px;
  background: var(--%NS%card);
  box-shadow: var(--%NS%rim), var(--%NS%drop);
  padding: 12px;
}
@media (width < 800px) {
  [data-feel=glass][_nghost-%COMP%]   a[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   a[_ngcontent-%COMP%] {
    margin-right: 12px;
    padding: 8px;
    border-radius: 26px;
  }
}
[data-feel=album][_nghost-%COMP%]   a[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   a[_ngcontent-%COMP%] {
  border-radius: 30px;
  background: var(--%NS%card);
  box-shadow: var(--%NS%rim), var(--%NS%drop);
  padding: 12px;
}
@media (width < 800px) {
  [data-feel=album][_nghost-%COMP%]   a[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   a[_ngcontent-%COMP%] {
    margin-right: 12px;
    padding: 8px;
    border-radius: 26px;
  }
}
[data-feel=lumen][_nghost-%COMP%]   a[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   a[_ngcontent-%COMP%] {
  isolation: isolate;
  border: 0;
  border-radius: var(--%NS%frame-radius);
  background: radial-gradient(75% 62% at 18% 112%, color-mix(in srgb, var(--%NS%light-1) var(--%NS%light-at-rest), transparent), transparent), radial-gradient(75% 55% at 92% 114%, color-mix(in srgb, var(--%NS%light-3) var(--%NS%light-at-rest), transparent), transparent), var(--%NS%card);
  box-shadow: inset 0 0 0 var(--%NS%frame-width) var(--%NS%frame);
  position: relative;
  isolation: isolate;
}
[data-feel=lumen][_nghost-%COMP%]   a[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   a[_ngcontent-%COMP%]::before {
  position: absolute;
  z-index: -1;
  inset: var(--%NS%frame-width);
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
    opacity: 32%;
  }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  [data-feel=lumen][_nghost-%COMP%]   a[_ngcontent-%COMP%]:hover::before, [data-feel=lumen]   [_nghost-%COMP%]   a[_ngcontent-%COMP%]:hover::before, [data-feel=lumen][_nghost-%COMP%]   a[_ngcontent-%COMP%]:focus-visible::before, [data-feel=lumen]   [_nghost-%COMP%]   a[_ngcontent-%COMP%]:focus-visible::before {
    animation: _ngcontent-%COMP%_pass 2.6s linear infinite;
  }
}
@media (hover: hover) {
  [data-feel=lumen][_nghost-%COMP%]   a[_ngcontent-%COMP%]:focus-visible:not(:hover)::before, [data-feel=lumen]   [_nghost-%COMP%]   a[_ngcontent-%COMP%]:focus-visible:not(:hover)::before {
    animation-iteration-count: 1.56;
    animation-fill-mode: forwards;
  }
}
[data-feel=lumen][_nghost-%COMP%]   a[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   a[_ngcontent-%COMP%] {
  padding: var(--%NS%frame-width);
}
[data-feel=lumen][_nghost-%COMP%]   a[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   a[_ngcontent-%COMP%]::before {
  border-radius: calc(var(--%NS%frame-radius) - var(--%NS%frame-width));
}
@media (width < 800px) {
  [data-feel=lumen][_nghost-%COMP%]   a[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   a[_ngcontent-%COMP%] {
    margin-right: 12px;
  }
}
a[_ngcontent-%COMP%] {
  
}
@media (hover: none) and (prefers-reduced-motion: no-preference) {
  [data-feel=lumen][_nghost-%COMP%]   .dot.reached[_ngcontent-%COMP%]    + a[_ngcontent-%COMP%]::before, [data-feel=lumen]   [_nghost-%COMP%]   .dot.reached[_ngcontent-%COMP%]    + a[_ngcontent-%COMP%]::before {
    animation: _ngcontent-%COMP%_pass 2.6s linear forwards, _ngcontent-%COMP%_leave 2.6s linear forwards;
  }
}
a[_ngcontent-%COMP%] {
  
}
[data-feel=album][_nghost-%COMP%]   a[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   a[_ngcontent-%COMP%] {
  position: relative;
  rotate: -1deg;
}
[data-feel=album][_nghost-%COMP%]   a[_ngcontent-%COMP%]::before, [data-feel=album]   [_nghost-%COMP%]   a[_ngcontent-%COMP%]::before {
  position: absolute;
  z-index: 1;
  top: -17px;
  left: 50%;
  width: 130px;
  height: 32px;
  margin-left: -65px;
  background: var(--%NS%tape);
  rotate: -2deg;
  content: "";
}
@media not (prefers-reduced-transparency: reduce) {
  [data-feel=album][_nghost-%COMP%]   a[_ngcontent-%COMP%]::before, [data-feel=album]   [_nghost-%COMP%]   a[_ngcontent-%COMP%]::before {
    -webkit-backdrop-filter: blur(5px);
    backdrop-filter: blur(5px);
  }
}
[data-feel=album][_nghost-%COMP%]   a[_ngcontent-%COMP%]::before, [data-feel=album]   [_nghost-%COMP%]   a[_ngcontent-%COMP%]::before {
  box-shadow: var(--%NS%tape-edge);
}
@media (width < 800px) {
  [data-feel=album][_nghost-%COMP%]   a[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   a[_ngcontent-%COMP%] {
    rotate: -0.7deg;
  }
}
[data-feel=album][_nghost-%COMP%]   li[_ngcontent-%COMP%]:nth-child(even)    > a[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   li[_ngcontent-%COMP%]:nth-child(even)    > a[_ngcontent-%COMP%] {
  rotate: 1deg;
}
@media (width < 800px) {
  [data-feel=album][_nghost-%COMP%]   li[_ngcontent-%COMP%]:nth-child(even)    > a[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   li[_ngcontent-%COMP%]:nth-child(even)    > a[_ngcontent-%COMP%] {
    rotate: 0.7deg;
  }
}
a[_ngcontent-%COMP%]:hover   h3[_ngcontent-%COMP%] {
  text-decoration: underline 3px var(--%NS%teal);
}

.photo[_ngcontent-%COMP%] {
  position: relative;
  overflow: hidden;
  height: min(58vh, 40vw);
  border-radius: var(--%NS%radius);
}
@media (width < 800px) {
  .photo[_ngcontent-%COMP%] {
    height: min(98vw, 56svh);
    border-radius: var(--%NS%radius) 0 0 var(--%NS%radius);
  }
}
[data-feel=journal][_nghost-%COMP%]   .photo[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   .photo[_ngcontent-%COMP%] {
  overflow: visible;
  border: 10px solid var(--%NS%print);
  border-radius: 2px;
  box-shadow: 0 3px 14px var(--%NS%print-shadow);
  rotate: -1.1deg;
}
[data-feel=journal][_nghost-%COMP%]   .photo[_ngcontent-%COMP%]::before, [data-feel=journal]   [_nghost-%COMP%]   .photo[_ngcontent-%COMP%]::before {
  position: absolute;
  z-index: 1;
  top: -26px;
  left: 50%;
  width: 130px;
  height: 32px;
  margin-left: -65px;
  background: var(--%NS%tape);
  rotate: -2deg;
  content: "";
}
@media (width < 800px) {
  [data-feel=journal][_nghost-%COMP%]   .photo[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   .photo[_ngcontent-%COMP%] {
    margin-right: 18px;
  }
}
[data-feel=journal][_nghost-%COMP%]   li[_ngcontent-%COMP%]:nth-child(even)   .photo[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   li[_ngcontent-%COMP%]:nth-child(even)   .photo[_ngcontent-%COMP%] {
  rotate: 1.2deg;
}
[data-feel=glass][_nghost-%COMP%]   .photo[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .photo[_ngcontent-%COMP%] {
  border-radius: 20px;
}
[data-feel=album][_nghost-%COMP%]   .photo[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .photo[_ngcontent-%COMP%] {
  border-radius: 20px;
}
[data-feel=lumen][_nghost-%COMP%]   .photo[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .photo[_ngcontent-%COMP%] {
  border-radius: calc(var(--%NS%frame-radius) - var(--%NS%frame-width));
}
@media (width < 800px) {
  [data-feel=glass][_nghost-%COMP%]   .photo[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .photo[_ngcontent-%COMP%] {
    height: min(84vw, 50svh);
  }
}
@media (width < 800px) {
  [data-feel=lumen][_nghost-%COMP%]   .photo[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .photo[_ngcontent-%COMP%] {
    height: min(84vw, 50svh);
  }
}
@media (width < 800px) {
  [data-feel=album][_nghost-%COMP%]   .photo[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .photo[_ngcontent-%COMP%] {
    height: min(84vw, 50svh);
  }
}

.text[_ngcontent-%COMP%] {
  display: grid;
  gap: 8px;
}
@media (width < 800px) {
  .text[_ngcontent-%COMP%] {
    padding-right: 16px;
  }
}
[data-feel=glass][_nghost-%COMP%]   .text[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .text[_ngcontent-%COMP%] {
  padding: 2px 12px 10px;
}
[data-feel=album][_nghost-%COMP%]   .text[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .text[_ngcontent-%COMP%] {
  padding: 2px 12px 10px;
}
[data-feel=lumen][_nghost-%COMP%]   .text[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .text[_ngcontent-%COMP%] {
  padding: 4px 20px 22px;
}
@media (width < 800px) {
  [data-feel=lumen][_nghost-%COMP%]   .text[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .text[_ngcontent-%COMP%] {
    padding: 2px 12px 14px;
  }
}

.kind[_ngcontent-%COMP%] {
  color: var(--%NS%accent);
  font: var(--%NS%note);
}

h3[_ngcontent-%COMP%] {
  font-size: clamp(1.7rem, 2.8vw, 2.6rem);
}
[data-feel=album][_nghost-%COMP%]   h3[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   h3[_ngcontent-%COMP%] {
  font-size: clamp(1.82rem, 2.9vw, 2.7rem);
}

.summary[_ngcontent-%COMP%] {
  max-width: 52ch;
}

ul[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 22px;
  font-weight: var(--%NS%label);
}

@keyframes _ngcontent-%COMP%_pass {
  to {
    background-position-x: -100%;
  }
}
@keyframes _ngcontent-%COMP%_leave {
  18%, 70% {
    opacity: 32%;
  }
  to {
    opacity: 0;
  }
}`]})},L=d.at(-1),R={title:`1001 Marches`,meta:L&&e({title:`1001 Marches`,text:`Des treks, des randonnées, des villes et des plages, dans l’ordre du voyage.`,path:``,place:L})},an=t;export{an as default,R as routeMeta};