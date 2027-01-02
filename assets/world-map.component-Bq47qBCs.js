import{B as e,F as t,M as n,O as r,Ot as i,R as a,at as o,b as s,h,it as m,j as u,k as d,ut as f,z as p}from"./index-5gvZHIsh.js";import{l}from"./countries-V3qOgsKD.js";var c=(e,t)=>t.slug;function g(e,t){if(e&1&&(i(),a(0,`circle`,4)),e&2){let e=t.$implicit;d(`cx`,e.x)(`cy`,e.y)}}function _(e,t){e&1&&(i(),a(0,`circle`,5)),e&2&&d(`cx`,t.x)(`cy`,t.y)}var v=class v{places=h.required();reached=h.required();pins=s(()=>this.places().map(({slug:e,position:t})=>({slug:e,...l(t)})));route=s(()=>this.pins().slice(0,this.reached()+1).map(({x:e,y:t})=>`${e},${t}`).join(` `));shift=s(()=>{let e=this.pins()[this.reached()];return e&&`${-e.x}px ${-e.y}px`});static ɵfac=function(e){return new(e||v)};static ɵcmp=t({type:v,selectors:[[`app-world-map`]],hostAttrs:[`aria-hidden`,`true`],inputs:{places:[1,`places`],reached:[1,`reached`]},decls:9,vars:4,consts:[[`viewBox`,`-210 -210 420 420`],[`href`,`world.svg#land`,1,`land`],[`href`,`world.svg#visited`,1,`visited`],[`href`,`world.svg#borders`,1,`borders`],[`r`,`4`],[`r`,`9`,1,`here`]],template:function(t,s){if(t&1&&(i(),e(0,`svg`,0)(1,`g`),a(2,`use`,1)(3,`use`,2)(4,`use`,3)(5,`polyline`),o(6,g,1,2,`circle`,4,c),n(8,_,1,2,`circle`,5),p()()),t&2){let e;r(),f(`translate`,s.shift()),r(4),d(`points`,s.route()),r(),m(s.pins()),r(2),u((e=s.pins()[s.reached()])?8:-1,e)}},styles:[`[_nghost-%COMP%] {
  display: block;
  overflow: hidden;
  height: 100%;
  background: var(--%NS%sea);
}

svg[_ngcontent-%COMP%] {
  display: block;
  overflow: visible;
  width: 100%;
  height: 100%;
}

@media (prefers-reduced-motion: no-preference) {
  g[_ngcontent-%COMP%] {
    transition: translate 1.2s ease-in-out;
  }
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
  stroke-width: 0.7;
}

polyline[_ngcontent-%COMP%] {
  fill: none;
  stroke: var(--%NS%ink);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-dasharray: 0.7 5.5;
}

circle[_ngcontent-%COMP%] {
  fill: var(--%NS%pin);
  stroke: var(--%NS%ink);
  stroke-width: 2;
}

.here[_ngcontent-%COMP%] {
  fill: var(--%NS%teal);
  stroke-width: 2.8;
}`]})};export{v as WorldMap};