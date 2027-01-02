import{A as e,B as t,C as n,E,F,I,J as o,M,O,Ot as l,R,S,Tt as f,Y as C,at as m,ct as _,g,h,it as y,j,k,nt as x,ot as d,p,tt as w,ut as T,v,wt as D,xt as c,yt as b,z}from"./index-5gvZHIsh.js";import{r}from"./backdrop.component-BtrS4X7p.js";var s=[`walked`],N=e=>[e];function P(e,n){if(e&1&&(l(),t(0,`svg`),R(1,`use`),z()),e&2){let e=n.$implicit;O(),k(`href`,`icons.svg#`+e)}}function i(n,E){if(n&1&&(t(0,`div`,5),m(1,P,2,1,`svg`,null,d),z()),n&2){let t=C();T(`translate`,t.tip()),e(`over-photo`,t.overPhoto()),O(),y(w(4,N,t.traveller()))}}var a=class e{dots=h.required();traveller=h.required();photos=h([]);reached=g.required();line=f(``);lineLength=f(0);walkedLength=f(0);tip=f(``);overPhoto=f(!1);box=D(n).nativeElement;walked=v.required(`walked`);constructor(){let{look:e}=D(r),t=D(c);E(()=>{let e=new ResizeObserver(()=>this.drawLine());e.observe(this.box),t.onDestroy(()=>e.disconnect())}),p(()=>{this.line()&&S(()=>this.followScroll())}),p(()=>{this.dots(),e(),S(()=>this.drawLine())})}followScroll(){let e=this.walked().nativeElement,t=e.getTotalLength();if(!t)return;let n=this.box.getBoundingClientRect(),E=Math.max(window.innerHeight*.6,260)-n.top,F=0,I=t;for(;I-F>1;){let t=(F+I)/2;e.getPointAtLength(t).y<E?F=t:I=t}let{x:o,y:M}=e.getPointAtLength(F);this.lineLength.set(t),this.walkedLength.set(F),this.tip.set(`${o}px ${M}px`),this.overPhoto.set(this.photos().some(e=>function(e,t,n){let{left:E,right:F,top:I,bottom:o}=e.nativeElement.getBoundingClientRect();return t>E&&t<F&&n>I&&n<o}(e,o+n.x,M+n.y))),this.reached.set(Math.max(0,this.dotCentres().filter(e=>e.y<=E).length-1))}drawLine(){let[e,...t]=this.dotCentres();if(!e)return;let n=e,E=`M${n.x} ${n.y}`;t.forEach((e,t)=>{let F=(e.y-n.y)/2,I=(window.innerWidth<800?10:34)*(t%2?1:-1);E+=`C${n.x+I} ${n.y+F} ${e.x+I} ${e.y-F} ${e.x} ${e.y}`,n=e}),this.line.set(E)}dotCentres(){let e=this.box.getBoundingClientRect();return this.dots().map(t=>{let n=t.nativeElement.getBoundingClientRect();return{x:n.x+n.width/2-e.x,y:n.y+n.height/2-e.y}})}static ɵfac=function(t){return new(t||e)};static ɵcmp=F({type:e,selectors:[[`app-drawn-line`]],viewQuery:function(e,t){e&1&&b(t.walked,s,5),e&2&&x()},hostAttrs:[`aria-hidden`,`true`],hostBindings:function(e,t){e&1&&o(`scroll`,function(){return t.followScroll()},_)},inputs:{dots:[1,`dots`],traveller:[1,`traveller`],photos:[1,`photos`],reached:[1,`reached`]},outputs:{reached:`reachedChange`},decls:6,vars:8,consts:[[`walked`,``],[1,`line`],[1,`edge`],[1,`walked`],[1,`traveller`,3,`over-photo`,`translate`],[1,`traveller`]],template:function(e,n){e&1&&(l(),t(0,`svg`,1),R(1,`path`)(2,`path`,2)(3,`path`,3,0),z(),M(5,i,3,6,`div`,4)),e&2&&(T(`--%NS%length`,n.lineLength())(`--%NS%remaining`,n.lineLength()-n.walkedLength()),O(),k(`d`,n.line()),O(),k(`d`,n.line()),O(),k(`d`,n.line()),O(2),j(n.tip()?5:-1))},styles:[`
[_nghost-%COMP%] {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.line[_ngcontent-%COMP%] {
  position: absolute;
  z-index: -1;
  overflow: visible;
  width: 100%;
  height: 100%;
}
.line[_ngcontent-%COMP%]   path[_ngcontent-%COMP%] {
  fill: none;
  stroke: var(--%NS%track-ahead);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-dasharray: 1 11;
}
.line[_ngcontent-%COMP%]   .walked[_ngcontent-%COMP%], .line[_ngcontent-%COMP%]   .edge[_ngcontent-%COMP%] {
  stroke: var(--%NS%track);
  stroke-width: 6;
  stroke-dasharray: var(--%NS%length);
  stroke-dashoffset: var(--%NS%remaining);
}
.line[_ngcontent-%COMP%]   .edge[_ngcontent-%COMP%] {
  display: none;
}
[data-feel=journal][_nghost-%COMP%]   .line[_ngcontent-%COMP%]   .walked[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   .line[_ngcontent-%COMP%]   .walked[_ngcontent-%COMP%] {
  stroke-width: 5;
}
.line[_ngcontent-%COMP%] {
  
}
[data-feel=glass][_nghost-%COMP%]   .line[_ngcontent-%COMP%]   path[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .line[_ngcontent-%COMP%]   path[_ngcontent-%COMP%] {
  stroke-width: 4.5;
}
[data-feel=glass][_nghost-%COMP%]   .line[_ngcontent-%COMP%]   .walked[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .line[_ngcontent-%COMP%]   .walked[_ngcontent-%COMP%] {
  stroke-width: 5.5;
}
[data-feel=glass][_nghost-%COMP%]   .line[_ngcontent-%COMP%]   .edge[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .line[_ngcontent-%COMP%]   .edge[_ngcontent-%COMP%] {
  display: inline;
  stroke: var(--%NS%track-edge);
  stroke-width: 10;
}
[data-feel=album][_nghost-%COMP%]   .line[_ngcontent-%COMP%]   path[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .line[_ngcontent-%COMP%]   path[_ngcontent-%COMP%] {
  stroke-width: 4.5;
}
[data-feel=album][_nghost-%COMP%]   .line[_ngcontent-%COMP%]   .walked[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .line[_ngcontent-%COMP%]   .walked[_ngcontent-%COMP%] {
  stroke-width: 5.5;
}
[data-feel=album][_nghost-%COMP%]   .line[_ngcontent-%COMP%]   .edge[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .line[_ngcontent-%COMP%]   .edge[_ngcontent-%COMP%] {
  display: inline;
  stroke: var(--%NS%track-edge);
  stroke-width: 10;
}

.traveller[_ngcontent-%COMP%] {
  position: absolute;
  z-index: 2;
  top: 0;
  left: 0;
  pointer-events: none;
}
.traveller[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {
  position: absolute;
  width: 54px;
  height: 54px;
  padding: 8px;
  border-radius: 50%;
  background: var(--%NS%teal);
  box-shadow: 0 0 0 3px var(--%NS%behind), var(--%NS%glow, 0 0 rgba(0, 0, 0, 0));
  color: var(--%NS%on-teal);
  translate: -50% -50%;
}
.traveller[_ngcontent-%COMP%] {
  
}
.traveller.over-photo[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {
  box-shadow: var(--%NS%halo);
}
@media (width < 800px) {
  .traveller[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {
    width: 36px;
    height: 36px;
    padding: 5px;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .traveller[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {
    transition: box-shadow 0.35s;
    animation: hop 0.35s cubic-bezier(0.3, 1.6, 0.6, 1);
  }
  @keyframes hop {
    from {
      scale: 0.5;
    }
  }
}
@media (prefers-reduced-motion: reduce) {
  .traveller[_ngcontent-%COMP%] {
    display: none;
  }
  .line[_ngcontent-%COMP%]   :is(.walked[_ngcontent-%COMP%], .edge[_ngcontent-%COMP%]) {
    stroke-dashoffset: 0;
  }
}`]})},L=new Intl.DateTimeFormat(`fr`,{dateStyle:`long`,timeZone:`UTC`}),u=new Intl.DateTimeFormat(`fr`,{month:`long`,year:`numeric`,timeZone:`UTC`}),A=class e{transform(e,t){return e.length===4?e:e.length===7?u.format(new Date(e)):L.formatRange(new Date(e),new Date(t)).replace(/\s*[–-]\s*/,` – `).replace(/\b1 (?=\D)/g,`1er `)}static ɵfac=function(t){return new(t||e)};static ɵpipe=I({name:`period`,type:e,pure:!0})};export{a as n,A as t};