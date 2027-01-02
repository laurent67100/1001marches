import{$,A,Ct as ti,D as r,F as i,G as a,I,J,K as c,L,M,O as d,Ot as f,Q,St as m,T,Tt as g,W,X,Y,Z,_t as ee,at as x,b,ct,d as C,dt as w,et,ft as E,gt as re,h,ht as D,i as ie,it as O,j,k as ae,lt,mt as v,nt as k,pt as u,r as N,ut,v as ce,vt as le,w as ue,wt as de,x as ne,y,yt as F}from"./index-5gvZHIsh.js";import{i as tt,n as nt,t as rt}from"./backdrop.component-BtrS4X7p.js";import{t as o}from"./kinds-5CsxMHbv.js";import{n as l,t as R}from"./period.pipe-BkJW3_1j.js";import{t as it}from"./to-not-found-page-Dpmfrq3U.js";import{t as at}from"./share-tags-DbxJz5aK.js";var z=(function(e){return e[e.Decimal=0]=`Decimal`,e[e.Percent=1]=`Percent`,e[e.Currency=2]=`Currency`,e[e.Scientific=3]=`Scientific`,e})(z||{}),B={Decimal:0,Group:1,List:2,PercentSign:3,PlusSign:4,MinusSign:5,Exponential:6,SuperscriptingExponent:7,PerMille:8,Infinity:9,NaN:10,TimeSeparator:11,CurrencyDecimal:12,CurrencyGroup:13};function V(e,t){let n=r(e),i=n[T.NumberSymbols][t];if(i===void 0){if(t===B.CurrencyDecimal)return n[T.NumberSymbols][B.Decimal];if(t===B.CurrencyGroup)return n[T.NumberSymbols][B.Group]}return i}var ot=/^(\d+)?\.((\d+)(-(\d+))?)?$/,st=22,H=`.`,U=`0`,te=`;`,oe=`,`,_=`#`;function se(e,t,n,r,i,a,I=!1){let J=``,c=!1;if(!isFinite(e))J=V(n,Number.isNaN(e)?B.NaN:B.Infinity);else{let L=function(e){let t=Math.abs(e)+``,n=0,r,i,a,I,J;for((i=t.indexOf(H))>-1&&(t=t.replace(H,``)),(a=t.search(/e/i))>0?(i<0&&(i=a),i+=+t.slice(a+1),t=t.substring(0,a)):i<0&&(i=t.length),a=0;t.charAt(a)===U;a++);if(a===(J=t.length))r=[0],i=1;else{for(J--;t.charAt(J)===U;)J--;for(i-=a,r=[],I=0;a<=J;a++,I++)r[I]=Number(t.charAt(a))}return i>st&&(r=r.splice(0,21),n=i-1,i=1),{digits:r,exponent:n,integerLen:i}}(e);I&&(L=function(e){if(e.digits[0]===0)return e;let t=e.digits.length-e.integerLen;return e.exponent?e.exponent+=2:(t===0?e.digits.push(0,0):t===1&&e.digits.push(0),e.integerLen+=2),e}(L));let M=t.minInt,d=t.minFrac,f=t.maxFrac;if(a){let e=a.match(ot);if(e===null)throw new m(2306,!1);let t=e[1],n=e[3],r=e[5];if(t!=null&&(M=G(t)),n!=null&&(d=G(n)),r==null?n!=null&&d>f&&(f=d):f=G(r),M>100||d>100||f>100)throw new m(2306,!1)}{let e=L,t=d,n=f;if(t>n)throw new m(2307,!1);let r=e.digits,i=r.length-e.integerLen,a=Math.min(Math.max(t,i),n),I=a+e.integerLen,J=r[I];if(I>0){r.splice(Math.max(e.integerLen,I));for(let e=I;e<r.length;e++)r[e]=0}else{i=Math.max(0,i),e.integerLen=1,r.length=Math.max(1,I=a+1),r[0]=0;for(let e=1;e<I;e++)r[e]=0}if(J>=5){if(I-1<0){for(let t=0;t>I;t--)r.unshift(0),e.integerLen++;r.unshift(1),e.integerLen++}else r[I-1]++}for(;i<Math.max(0,a);i++)r.push(0);let c=a!==0,M=t+e.integerLen,Q=r.reduceRight(function(e,t,n,r){return t+=e,r[n]=t<10?t:t-10,c&&(r[n]===0&&n>=M?r.pop():c=!1),+(t>=10)},0);Q&&(r.unshift(Q),e.exponent?(r.pop(),e.exponent++):e.integerLen++)}let Q=L.digits,T=L.integerLen,g=L.exponent,W=[];for(c=Q.every(e=>!e);T<M;T++)Q.unshift(0);for(;T<0;T++)Q.unshift(0);T>0?W=Q.splice(T,Q.length):(W=Q,Q=[0]);let X=[];for(Q.length>=t.lgSize&&X.unshift(Q.splice(-t.lgSize,Q.length).join(``));Q.length>t.gSize;)X.unshift(Q.splice(-t.gSize,Q.length).join(``));Q.length&&X.unshift(Q.join(``)),J=X.join(V(n,r)),W.length&&(J+=V(n,i)+W.join(``)),g&&(J+=V(n,B.Exponential)+`+`+g)}return J=e<0&&!c?t.negPre+J+t.negSuf:t.posPre+J+t.posSuf}function dt(e,t,n){return se(e,en(function(e,t){return r(e)[T.NumberFormats][t]}(t,z.Decimal),V(t,B.MinusSign)),t,B.Group,B.Decimal,n)}function en(e,t=`-`){let n={minInt:1,minFrac:0,maxFrac:0,posPre:``,posSuf:``,negPre:``,negSuf:``,gSize:0,lgSize:0},r=e.split(te),i=r[0],a=r[1],I=i.indexOf(H)===-1?[i.substring(0,i.lastIndexOf(U)+1),i.substring(i.lastIndexOf(U)+1)]:i.split(H),J=I[0],c=I[1]||``;n.posPre=J.substring(0,J.indexOf(_));for(let e=0;e<c.length;e++){let t=c.charAt(e);t===U?n.minFrac=n.maxFrac=e+1:t===_?n.maxFrac=e+1:n.posSuf+=t}let L=J.split(oe);if(n.gSize=L[1]?L[1].length:0,n.lgSize=L[2]||L[1]?(L[2]||L[1]).length:0,a){let e=i.length-n.posPre.length-n.posSuf.length,t=a.indexOf(_);n.negPre=a.substring(0,t).replace(/'/g,``),n.negSuf=a.slice(t+e).replace(/'/g,``)}else n.negPre=t+n.posPre,n.negSuf=n.posSuf;return n}function G(e){let t=parseInt(e);if(isNaN(t))throw new m(2305,!1);return t}function tn(e,t){return new m(2100,!1)}var K=(()=>{class e{_locale;constructor(e){this._locale=e}transform(t,n,r){if(t==null||t===``||t!==t)return null;r||=this._locale;try{return dt(nn(t),r,n)}catch(t){throw tn(e,t.message)}}static ɵfac=function(t){return new(t||e)(L(ue,16))};static ɵpipe=I({name:`number`,type:e,pure:!0})}return e})();function nn(e){if(typeof e==`string`&&!isNaN(Number(e)-parseFloat(e)))return Number(e);if(typeof e!=`number`)throw new m(2309,!1);return e}var rn=()=>[];function an(e,t){e&1&&W(0,`div`,8),e&2&&ut(`left`,t.x,`%`)(`top`,t.y,`%`)}function on(e,t){if(e&1&&(c(0,`div`,5),f(),c(1,`svg`,6),W(2,`polyline`),a(),M(3,an,1,4,`div`,7),a()),e&2){let e,t=Y();d(2),ae(`points`,t.points()),d(),j((e=t.marker())?3:-1,e)}}function sn(e,t){if(e&1&&(w(0),X(1,`number`)),e&2){let e=Y(),t=Y();D(` Jour `,e.lastDay??e.day,` sur `,t.place().days,``,e.altitude?`, `+Z(1,3,e.altitude)+`\xA0m`:``,` `)}}function cn(e,t){if(e&1&&w(0),e&2){let e=Y(2);v(` Étape `,e.reachedStep()+1,` sur `,e.place().steps.length,` `)}}function ln(e,t){e&1&&(c(0,`p`),M(1,sn,2,5)(2,cn,1,2),a()),e&2&&(d(),j(t.day?1:2))}var un=class e{place=h.required();reachedStep=h.required();step=b(()=>this.place().steps[this.reachedStep()]);profile=b(()=>{let{steps:e}=this.place(),t=e.flatMap(({altitude:e})=>e??[]),n=Math.min(...t),r=Math.max(...t)-n||1;return e.map(({altitude:t},i)=>t===void 0?void 0:{x:i/Math.max(1,e.length-1)*100,y:100-(t-n)/r*100})});points=b(()=>this.profile().flatMap(e=>e?`${e.x},${e.y}`:[]).join(` `));marker=b(()=>this.profile()[this.reachedStep()]);static ɵfac=function(t){return new(t||e)};static ɵcmp=i({type:e,selectors:[[`app-trail-bar`]],inputs:{place:[1,`place`],reachedStep:[1,`reachedStep`]},decls:9,vars:6,consts:[[1,`bar`],[1,`photo`],[`alt`,``,`fill`,``,`sizes`,`10vw`,3,`ngSrc`],[`fragment`,`debut`,3,`routerLink`],[1,`visually-hidden`],[`aria-hidden`,`true`,1,`profile`],[`viewBox`,`0 0 100 100`,`preserveAspectRatio`,`none`],[1,`marker`,3,`left`,`top`],[1,`marker`]],template:function(e,t){if(e&1&&(c(0,`div`,0)(1,`div`,1),W(2,`img`,2),a(),c(3,`a`,3),w(4),c(5,`span`,4),w(6,`, revenir en haut de la page`),a()(),M(7,on,4,2,`div`,5),M(8,ln,3,1,`p`),a()),e&2){let e;d(2),$(`ngSrc`,t.place().cover.name),d(),$(`routerLink`,et(5,rn)),d(),u(` `,t.place().name),d(3),j(t.points()?7:-1),d(),j((e=t.step())?8:-1,e)}},dependencies:[C,ie,K],styles:[`
[_nghost-%COMP%] {
  position: sticky;
  z-index: 10;
  top: 0;
  display: block;
}

.bar[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: 92px auto 1fr 12.5em;
  gap: 16px;
  align-items: center;
  height: 68px;
  padding-right: var(--%NS%side);
  border-bottom: 1px solid var(--%NS%line);
  background: var(--%NS%card);
}
@media not (prefers-reduced-transparency: reduce) {
  [data-feel=glass][_nghost-%COMP%]   .bar[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .bar[_ngcontent-%COMP%] {
    -webkit-backdrop-filter: blur(22px) saturate(1.6);
    backdrop-filter: blur(22px) saturate(1.6);
  }
}
@media not (prefers-reduced-transparency: reduce) {
  [data-feel=album][_nghost-%COMP%]   .bar[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .bar[_ngcontent-%COMP%] {
    -webkit-backdrop-filter: blur(22px) saturate(1.6);
    backdrop-filter: blur(22px) saturate(1.6);
  }
}

.photo[_ngcontent-%COMP%] {
  position: relative;
  height: 100%;
}

a[_ngcontent-%COMP%] {
  font: var(--%NS%heading) 1.2rem/1.1 var(--%NS%font-head);
  text-decoration: none;
}
a[_ngcontent-%COMP%]:hover {
  text-decoration: underline;
}

.profile[_ngcontent-%COMP%] {
  position: relative;
  justify-self: end;
  width: min(100%, 340px);
  height: 34px;
}

svg[_ngcontent-%COMP%] {
  display: block;
  overflow: visible;
  width: 100%;
  height: 100%;
}

polyline[_ngcontent-%COMP%] {
  fill: none;
  stroke: var(--%NS%accent);
  stroke-width: 2;
  vector-effect: non-scaling-stroke;
}

.marker[_ngcontent-%COMP%] {
  position: absolute;
  width: 16px;
  height: 16px;
  border: 3px solid var(--%NS%ink);
  border-radius: 50%;
  background: var(--%NS%teal);
  translate: -50% -50%;
}
@media (prefers-reduced-motion: no-preference) {
  .marker[_ngcontent-%COMP%] {
    transition: left 0.3s, top 0.3s;
  }
}

p[_ngcontent-%COMP%] {
  grid-column: -2;
  font-weight: var(--%NS%label);
  line-height: 1.25;
  text-align: right;
}

@media (width < 800px) {
  .bar[_ngcontent-%COMP%] {
    grid-template-columns: 1fr 1fr auto;
    gap: 14px;
    padding-left: var(--%NS%side);
  }
  .photo[_ngcontent-%COMP%] {
    display: none;
  }
  a[_ngcontent-%COMP%] {
    font-size: 1rem;
  }
  p[_ngcontent-%COMP%] {
    max-width: 7.5em;
    font-size: 0.9375rem;
  }
}`]})},dn=[`photo`],er=[`dot`],tr=(e,t)=>t.name;function nr(e,t){if(e&1&&w(0),e&2){let e=Y(2).$implicit;v(` `,e.lastDay?`Jours `+e.day+` à `+e.lastDay:`Jour `+e.day,``,e.altitude?`, `:``,` `)}}function rr(e,t){if(e&1&&(c(0,`p`,10),M(1,nr,1,2),w(2),X(3,`number`),a()),e&2){let e=Y().$implicit;d(),j(e.day?1:-1),d(),u(` `,e.altitude?Z(3,2,e.altitude)+`\xA0m`:``,` `)}}function ir(e,t){if(e&1&&(c(0,`li`),W(1,`div`,8,0),c(3,`div`,9),M(4,rr,4,4,`p`,10),c(5,`h3`),w(6),a(),c(7,`p`),w(8),a()(),c(9,`figure`)(10,`div`,11,1),W(12,`img`,12),a()()()),e&2){let e=t.$implicit,n=t.$index,r=Y();A(`large`,e.large),d(),A(`reached`,n<=r.reachedStep()),d(3),j(e.day||e.altitude?4:-1),d(2),E(e.name),d(2),E(e.text),d(4),$(`ngSrc`,e.photo.name)(`alt`,e.photo.alt)(`sizes`,e.large?`(width < 1080px) 100vw, 70vw`:`(width < 800px) 100vw, 33vw`)}}var q=class e{place=h.required();reachedStep=g(0);photos=y(`photo`);dots=y(`dot`);traveller=b(()=>o[this.place().kind].traveller);byDay=b(()=>this.place().steps.some(({day:e})=>e));static ɵfac=function(t){return new(t||e)};static ɵcmp=i({type:e,selectors:[[`app-trail`]],viewQuery:function(e,t){e&1&&F(t.photos,dn,5)(t.dots,er,5),e&2&&k(2)},inputs:{place:[1,`place`]},decls:9,vars:7,consts:[[`dot`,``],[`photo`,``],[3,`place`,`reachedStep`],[`id`,`trail`],[1,`steps`],[3,`reachedChange`,`dots`,`photos`,`traveller`,`reached`],[`aria-labelledby`,`trail`],[3,`large`],[1,`dot`],[1,`text`],[1,`day`],[1,`photo`],[`fill`,``,3,`ngSrc`,`alt`,`sizes`]],template:function(e,t){e&1&&(c(0,`section`),W(1,`app-trail-bar`,2),c(2,`h2`,3),w(3),a(),c(4,`div`,4)(5,`app-drawn-line`,5),ee(`reachedChange`,function(e){return re(t.reachedStep,e)||(t.reachedStep=e),e}),a(),c(6,`ol`,6),x(7,ir,13,10,`li`,7,tr),a()()()),e&2&&(d(),$(`place`,t.place())(`reachedStep`,t.reachedStep()),d(2),E(t.byDay()?`Jour après jour`:`Étape par étape`),d(2),$(`dots`,t.dots())(`photos`,t.photos())(`traveller`,t.traveller()),le(`reached`,t.reachedStep),d(2),O(t.place().steps))},dependencies:[l,C,un,K],styles:[`
section[_ngcontent-%COMP%] {
  padding-bottom: 40px;
  background: var(--%NS%wash);
}
[data-feel=journal][_nghost-%COMP%]   section[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   section[_ngcontent-%COMP%] {
  background: none;
}
[data-feel=glass][_nghost-%COMP%]   section[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   section[_ngcontent-%COMP%] {
  background: none;
}
[data-feel=album][_nghost-%COMP%]   section[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   section[_ngcontent-%COMP%] {
  background: none;
}
section[_ngcontent-%COMP%] {
  
}
[data-feel=lumen][_nghost-%COMP%]   section[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   section[_ngcontent-%COMP%] {
  background: linear-gradient(transparent, var(--%NS%trail) 110px calc(100% - 110px), transparent);
}

h2[_ngcontent-%COMP%] {
  margin-top: 56px;
  padding: 0 var(--%NS%side);
  text-align: center;
}

.steps[_ngcontent-%COMP%] {
  position: relative;
  isolation: isolate;
  --%NS%behind: var(--%NS%wash);
}
[data-feel=lumen][_nghost-%COMP%]   .steps[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .steps[_ngcontent-%COMP%] {
  --%NS%behind: var(--%NS%background);
}
.steps[_ngcontent-%COMP%] {
  max-width: 1080px;
  margin: auto;
  padding: 30px var(--%NS%side);
}

.dot[_ngcontent-%COMP%] {
  width: 22px;
  height: 22px;
  border: 4px solid var(--%NS%teal);
  border-radius: 50%;
  background: var(--%NS%solid, var(--%NS%behind));
}
.dot.reached[_ngcontent-%COMP%] {
  border-color: var(--%NS%ink);
  background: var(--%NS%teal);
}

h3[_ngcontent-%COMP%] {
  font-size: 1.7rem;
}
[data-feel=journal][_nghost-%COMP%]   h3[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   h3[_ngcontent-%COMP%] {
  font-size: 1.4rem;
}
[data-feel=album][_nghost-%COMP%]   h3[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   h3[_ngcontent-%COMP%] {
  font-size: 1.4rem;
}

.day[_ngcontent-%COMP%] {
  color: var(--%NS%accent);
  font: var(--%NS%day);
}
[data-feel=glass][_nghost-%COMP%]   .day[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .day[_ngcontent-%COMP%] {
  color: var(--%NS%ink);
}
[data-feel=album][_nghost-%COMP%]   .day[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .day[_ngcontent-%COMP%] {
  color: var(--%NS%ink);
}

.text[_ngcontent-%COMP%] {
  display: grid;
  gap: 6px;
}

figure[_ngcontent-%COMP%] {
  --%NS%height: 56vw;
}
[data-feel=journal][_nghost-%COMP%]   figure[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   figure[_ngcontent-%COMP%] {
  position: relative;
  border: 10px solid var(--%NS%print);
  border-radius: 2px;
  box-shadow: 0 3px 14px var(--%NS%print-shadow);
  rotate: -1.1deg;
}
[data-feel=journal][_nghost-%COMP%]   figure[_ngcontent-%COMP%]::before, [data-feel=journal]   [_nghost-%COMP%]   figure[_ngcontent-%COMP%]::before {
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
figure[_ngcontent-%COMP%] {
  
}
[data-feel=album][_nghost-%COMP%]   figure[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   figure[_ngcontent-%COMP%] {
  border-radius: 30px;
  background: var(--%NS%card);
  box-shadow: var(--%NS%rim), var(--%NS%drop);
  position: relative;
  padding: 12px;
  rotate: -1deg;
}
[data-feel=album][_nghost-%COMP%]   figure[_ngcontent-%COMP%]::before, [data-feel=album]   [_nghost-%COMP%]   figure[_ngcontent-%COMP%]::before {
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
  [data-feel=album][_nghost-%COMP%]   figure[_ngcontent-%COMP%]::before, [data-feel=album]   [_nghost-%COMP%]   figure[_ngcontent-%COMP%]::before {
    -webkit-backdrop-filter: blur(5px);
    backdrop-filter: blur(5px);
  }
}
[data-feel=album][_nghost-%COMP%]   figure[_ngcontent-%COMP%]::before, [data-feel=album]   [_nghost-%COMP%]   figure[_ngcontent-%COMP%]::before {
  box-shadow: var(--%NS%tape-edge);
}
@media (width < 800px) {
  [data-feel=album][_nghost-%COMP%]   figure[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   figure[_ngcontent-%COMP%] {
    padding: 8px;
    border-radius: 26px;
    rotate: -0.7deg;
  }
}
[data-feel=journal][_nghost-%COMP%]   li[_ngcontent-%COMP%]:nth-child(even)   figure[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   li[_ngcontent-%COMP%]:nth-child(even)   figure[_ngcontent-%COMP%] {
  rotate: 1.2deg;
}
[data-feel=album][_nghost-%COMP%]   li[_ngcontent-%COMP%]:nth-child(even)   figure[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   li[_ngcontent-%COMP%]:nth-child(even)   figure[_ngcontent-%COMP%] {
  rotate: 1deg;
}
@media (width < 800px) {
  [data-feel=album][_nghost-%COMP%]   li[_ngcontent-%COMP%]:nth-child(even)   figure[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   li[_ngcontent-%COMP%]:nth-child(even)   figure[_ngcontent-%COMP%] {
    rotate: 0.7deg;
  }
}

.photo[_ngcontent-%COMP%] {
  position: relative;
  overflow: hidden;
  height: var(--%NS%height);
  border-radius: var(--%NS%radius);
}
[data-feel=journal][_nghost-%COMP%]   .photo[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   .photo[_ngcontent-%COMP%] {
  border-radius: 0;
}
[data-feel=album][_nghost-%COMP%]   .photo[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .photo[_ngcontent-%COMP%] {
  border-radius: 20px;
}


li[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: 44px 1fr;
  align-items: start;
  padding-bottom: 32px;
}

figure[_ngcontent-%COMP%] {
  grid-column: 2;
  margin-top: 14px;
  
}
[data-feel=journal][_nghost-%COMP%]   figure[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   figure[_ngcontent-%COMP%] {
  margin-top: 32px;
}
[data-feel=album][_nghost-%COMP%]   figure[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   figure[_ngcontent-%COMP%] {
  margin-top: 32px;
}


@media (width >= 800px) {
  li[_ngcontent-%COMP%]:not(.large) {
    grid-template-columns: 1fr 100px 1fr;
    align-items: center;
    padding: 22px 0;
  }
  li[_ngcontent-%COMP%]:not(.large)    > *[_ngcontent-%COMP%] {
    grid-row: 1;
  }
  li[_ngcontent-%COMP%]:not(.large)   .dot[_ngcontent-%COMP%] {
    grid-column: 2;
    justify-self: center;
  }
  li[_ngcontent-%COMP%]:not(.large)   .text[_ngcontent-%COMP%] {
    grid-column: 3;
  }
  li[_ngcontent-%COMP%]:not(.large)   figure[_ngcontent-%COMP%] {
    --%NS%height: 300px;
    grid-column: 1;
    margin: 0;
  }
  li[_ngcontent-%COMP%]:not(.large):nth-child(even)   .text[_ngcontent-%COMP%] {
    grid-column: 1;
    text-align: right;
  }
  li[_ngcontent-%COMP%]:not(.large):nth-child(even)   figure[_ngcontent-%COMP%] {
    grid-column: 3;
  }
  li[_ngcontent-%COMP%]:not(.large):nth-child(3n+1)   .dot[_ngcontent-%COMP%] {
    translate: -22px;
  }
  li[_ngcontent-%COMP%]:not(.large):nth-child(3n)   .dot[_ngcontent-%COMP%] {
    translate: 22px;
  }
  .large[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
    justify-items: center;
    padding: 26px 0;
  }
  .large[_ngcontent-%COMP%]   figure[_ngcontent-%COMP%] {
    --%NS%height: min(64vw, 560px);
    grid-column: 1;
    grid-row: 2;
    width: 100%;
  }
  .large[_ngcontent-%COMP%]   .text[_ngcontent-%COMP%] {
    grid-row: 3;
    justify-self: start;
    max-width: 430px;
    margin-top: 16px;
  }
}`]})},ar=[`photo`],s=(e,t)=>t.name;function or(e,t){if(e&1&&(c(0,`div`)(1,`dt`),w(2),a(),c(3,`dd`),w(4),a()()),e&2){let e=t.$implicit;d(2),E(e.name),d(2),E(e.text)}}function sr(e,t){e&1&&(c(0,`div`)(1,`dt`),w(2,`Point culminant`),a(),c(3,`dd`),w(4),X(5,`number`),a()()),e&2&&(d(4),v(``,t.name,`, `,Z(5,2,t.altitude),`\xA0m`))}function cr(e,t){if(e&1&&(c(0,`div`)(1,`dt`),w(2),a(),c(3,`dd`),w(4),a()()),e&2){let e=t.$implicit;d(2),E(e.name),d(2),E(e.text)}}function P(e,t){if(e&1&&(c(0,`section`,7)(1,`h2`),w(2,`Bon à savoir`),a(),c(3,`dl`,11),M(4,sr,6,4,`div`),x(5,cr,5,2,`div`,null,s),a()()),e&2){let e,t=Y();d(4),j((e=t.place().highestPoint)?4:-1,e),d(),O(t.place().goodToKnow)}}function lr(e,t){if(e&1&&W(0,`app-trail`,9),e&2){let e=Y();$(`place`,e.place())}}function ur(e,t){if(e&1&&(c(0,`li`)(1,`div`,12,0),W(3,`img`,13),a()()),e&2){let e=t.$implicit;d(3),$(`ngSrc`,e.name)(`alt`,e.alt)}}function dr(e,t){if(e&1&&(c(0,`section`,10)(1,`h2`),w(2,`D’autres photos`),a(),c(3,`ul`),x(4,ur,4,2,`li`,null,s),a()()),e&2){let e=Y();d(4),O(e.place().morePhotos)}}var e=class e{place=h.required();kinds=o;lookedAt=ne(()=>this.place().cover.name);trail=ce(q);morePhotos=y(`photo`);photosBelow=b(()=>{let{steps:e,morePhotos:t}=this.place(),n=[...this.trail()?.photos()??[],...this.morePhotos()];return[...e.map(({photo:e})=>e),...t].flatMap(({name:e},t)=>{let r=n[t]?.nativeElement;return r?{name:e,box:r}:[]})});constructor(){let{place:e}=de(tt);ti(()=>e.set(this.place().slug))}followScroll(){let{innerHeight:e,scrollY:t}=window,n=document.documentElement.scrollHeight-e-t,r=e-Math.min(n,e*.4),i=this.photosBelow().findLast(({box:e})=>e.getBoundingClientRect().top<r);this.lookedAt.set(i?.name??this.place().cover.name)}static ɵfac=function(t){return new(t||e)};static ɵcmp=i({type:e,selectors:[[`app-place-page`]],viewQuery:function(e,t){e&1&&F(t.trail,q,5)(t.morePhotos,ar,5),e&2&&k(2)},hostBindings:function(e,t){e&1&&J(`scroll`,function(){return t.followScroll()},ct)},inputs:{place:[1,`place`]},decls:20,vars:15,consts:[[`photo`,``],[3,`photo`],[`id`,`debut`,1,`hero`],[`fill`,``,`priority`,``,`sizes`,`(max-aspect-ratio: 3/2) 150vh, 100vw`,3,`ngSrc`,`alt`],[1,`panel`],[1,`kind`],[1,`facts`],[1,`know`],[1,`story`,3,`innerHTML`],[3,`place`],[1,`more`],[1,`details`],[1,`photo`],[`fill`,``,`sizes`,`(width < 800px) 100vw, 33vw`,3,`ngSrc`,`alt`]],template:function(e,t){e&1&&(W(0,`app-backdrop`,1)(1,`app-site-header`),c(2,`main`)(3,`section`,2),W(4,`img`,3),c(5,`div`,4)(6,`p`,5),w(7),X(8,`period`),a(),c(9,`h1`),w(10),a(),c(11,`p`),w(12),a(),c(13,`dl`,6),x(14,or,5,2,`div`,null,s),a()()(),M(16,P,7,1,`section`,7),W(17,`section`,8),M(18,lr,1,1,`app-trail`,9),M(19,dr,6,0,`section`,10),a()),e&2&&($(`photo`,t.lookedAt()),d(4),$(`ngSrc`,t.place().cover.name)(`alt`,t.place().cover.alt),d(3),D(` `,t.kinds[t.place().kind].name,`, `,t.place().country,`, `,Q(8,12,t.place().start,t.place().end),` `),d(3),E(t.place().name),d(2),E(t.place().summary),d(2),O(t.place().facts),d(2),j(t.place().highestPoint||t.place().goodToKnow.length?16:-1),d(),$(`innerHTML`,t.place().story,lt),d(),j(t.place().steps.length?18:-1),d(),j(t.place().morePhotos.length?19:-1))},dependencies:[rt,C,nt,q,K,R],styles:[`
.hero[_ngcontent-%COMP%] {
  position: relative;
  display: grid;
  align-items: end;
  min-height: min(100svh - var(--%NS%header), 860px);
}
@media (width < 800px) {
  .hero[_ngcontent-%COMP%] {
    min-height: calc(100svh - var(--%NS%header) - var(--%NS%tabs));
  }
}

.panel[_ngcontent-%COMP%] {
  position: relative;
  display: grid;
  gap: 12px;
  max-width: 640px;
  margin: 30svh var(--%NS%side) 40px;
  padding: clamp(20px, 3vw, 34px);
  border-radius: calc(var(--%NS%radius) + 6px);
  background: color-mix(in srgb, var(--%NS%card) 90%, transparent);
  backdrop-filter: blur(18px);
}
@media (width < 800px) {
  .panel[_ngcontent-%COMP%] {
    margin: 34svh 12px 14px;
  }
}
[data-feel=journal][_nghost-%COMP%]   .panel[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   .panel[_ngcontent-%COMP%] {
  border-radius: 2px;
  background: var(--%NS%background);
  box-shadow: 0 8px 30px var(--%NS%shadow);
  backdrop-filter: none;
  rotate: -1deg;
}
[data-feel=journal][_nghost-%COMP%]   .panel[_ngcontent-%COMP%]::before, [data-feel=journal]   [_nghost-%COMP%]   .panel[_ngcontent-%COMP%]::before {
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
[data-feel=glass][_nghost-%COMP%]   .panel[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .panel[_ngcontent-%COMP%] {
  border-radius: 30px;
  background: var(--%NS%card);
  box-shadow: var(--%NS%rim), var(--%NS%drop);
}
@media not (prefers-reduced-transparency: reduce) {
  [data-feel=glass][_nghost-%COMP%]   .panel[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .panel[_ngcontent-%COMP%] {
    -webkit-backdrop-filter: blur(22px) saturate(1.6);
    backdrop-filter: blur(22px) saturate(1.6);
  }
}
[data-feel=glass][_nghost-%COMP%]   .panel[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .panel[_ngcontent-%COMP%] {
  background: var(--%NS%panel);
}
@media (prefers-reduced-transparency: reduce) {
  [data-feel=glass][_nghost-%COMP%]   .panel[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .panel[_ngcontent-%COMP%] {
    backdrop-filter: none;
  }
}
[data-feel=album][_nghost-%COMP%]   .panel[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .panel[_ngcontent-%COMP%] {
  border-radius: 30px;
  background: var(--%NS%card);
  box-shadow: var(--%NS%rim), var(--%NS%drop);
}
@media not (prefers-reduced-transparency: reduce) {
  [data-feel=album][_nghost-%COMP%]   .panel[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .panel[_ngcontent-%COMP%] {
    -webkit-backdrop-filter: blur(22px) saturate(1.6);
    backdrop-filter: blur(22px) saturate(1.6);
  }
}
[data-feel=album][_nghost-%COMP%]   .panel[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .panel[_ngcontent-%COMP%] {
  background: var(--%NS%panel);
}
@media (prefers-reduced-transparency: reduce) {
  [data-feel=album][_nghost-%COMP%]   .panel[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .panel[_ngcontent-%COMP%] {
    backdrop-filter: none;
  }
}
[data-feel=album][_nghost-%COMP%]   .panel[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .panel[_ngcontent-%COMP%] {
  rotate: -1deg;
}
[data-feel=album][_nghost-%COMP%]   .panel[_ngcontent-%COMP%]::before, [data-feel=album]   [_nghost-%COMP%]   .panel[_ngcontent-%COMP%]::before {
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
  [data-feel=album][_nghost-%COMP%]   .panel[_ngcontent-%COMP%]::before, [data-feel=album]   [_nghost-%COMP%]   .panel[_ngcontent-%COMP%]::before {
    -webkit-backdrop-filter: blur(5px);
    backdrop-filter: blur(5px);
  }
}
[data-feel=album][_nghost-%COMP%]   .panel[_ngcontent-%COMP%]::before, [data-feel=album]   [_nghost-%COMP%]   .panel[_ngcontent-%COMP%]::before {
  box-shadow: var(--%NS%tape-edge);
}
@media (width < 800px) {
  [data-feel=album][_nghost-%COMP%]   .panel[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .panel[_ngcontent-%COMP%] {
    rotate: -0.7deg;
  }
}
[data-feel=lumen][_nghost-%COMP%]   .panel[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .panel[_ngcontent-%COMP%] {
  isolation: isolate;
  border: 0;
  border-radius: var(--%NS%frame-radius);
  background: radial-gradient(75% 62% at 18% 112%, color-mix(in srgb, var(--%NS%light-1) var(--%NS%light-at-rest), transparent), transparent), radial-gradient(75% 55% at 92% 114%, color-mix(in srgb, var(--%NS%light-3) var(--%NS%light-at-rest), transparent), transparent), var(--%NS%card);
  box-shadow: inset 0 0 0 var(--%NS%frame-width) var(--%NS%frame);
  padding: clamp(26px, 3.4vw, 42px);
  backdrop-filter: none;
}

h1[_ngcontent-%COMP%] {
  font-size: clamp(2.3rem, 5vw, 3.8rem);
}
[data-feel=journal][_nghost-%COMP%]   h1[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   h1[_ngcontent-%COMP%] {
  font-size: clamp(2.4rem, 5vw, 4rem);
}
[data-feel=album][_nghost-%COMP%]   h1[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   h1[_ngcontent-%COMP%] {
  font-size: clamp(2.5rem, 5.2vw, 4.15rem);
}

.kind[_ngcontent-%COMP%] {
  color: var(--%NS%accent);
  font: var(--%NS%note);
}

.facts[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(3, auto);
  gap: 8px 20px;
  justify-content: space-between;
  padding-top: 14px;
  border-top: 1px solid var(--%NS%line);
}
.facts[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column-reverse;
}
.facts[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {
  font-size: 0.9375rem;
}
.facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {
  font: var(--%NS%heading) clamp(1.3rem, 2.6vw, 2rem)/1.1 var(--%NS%font-head);
}
[data-feel=journal][_nghost-%COMP%]   .facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   .facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {
  font-size: clamp(1.3rem, 2.2vw, 1.7rem);
}
[data-feel=album][_nghost-%COMP%]   .facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {
  font-size: clamp(1.3rem, 2.2vw, 1.7rem);
}
@media (width < 800px) {
  .facts[_ngcontent-%COMP%] {
    gap: 8px 12px;
  }
}


[data-feel=glass][_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=glass][_nghost-%COMP%]   .story[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .story[_ngcontent-%COMP%] {
  border-radius: 30px;
  background: var(--%NS%card);
  box-shadow: var(--%NS%rim), var(--%NS%drop);
}
[data-feel=album][_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=album][_nghost-%COMP%]   .story[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .story[_ngcontent-%COMP%] {
  border-radius: 30px;
  background: var(--%NS%card);
  box-shadow: var(--%NS%rim), var(--%NS%drop);
}
[data-feel=lumen][_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=lumen][_nghost-%COMP%]   .story[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .story[_ngcontent-%COMP%] {
  isolation: isolate;
  border: 0;
  border-radius: var(--%NS%frame-radius);
  background: radial-gradient(75% 62% at 18% 112%, color-mix(in srgb, var(--%NS%light-1) var(--%NS%light-at-rest), transparent), transparent), radial-gradient(75% 55% at 92% 114%, color-mix(in srgb, var(--%NS%light-3) var(--%NS%light-at-rest), transparent), transparent), var(--%NS%card);
  box-shadow: inset 0 0 0 var(--%NS%frame-width) var(--%NS%frame);
}
[data-feel=glass][_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=glass][_nghost-%COMP%]   .story[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .story[_ngcontent-%COMP%] {
  margin: 28px var(--%NS%side) 0;
}
@media (width < 800px) {
  [data-feel=glass][_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=glass][_nghost-%COMP%]   .story[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .story[_ngcontent-%COMP%] {
    margin: 14px 12px 0;
  }
}
[data-feel=lumen][_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=lumen][_nghost-%COMP%]   .story[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .story[_ngcontent-%COMP%] {
  margin: 28px var(--%NS%side) 0;
}
@media (width < 800px) {
  [data-feel=lumen][_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=lumen][_nghost-%COMP%]   .story[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .story[_ngcontent-%COMP%] {
    margin: 14px 12px 0;
  }
}
[data-feel=album][_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=album][_nghost-%COMP%]   .story[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .story[_ngcontent-%COMP%] {
  margin: 28px var(--%NS%side) 0;
}
@media (width < 800px) {
  [data-feel=album][_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=album][_nghost-%COMP%]   .story[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .story[_ngcontent-%COMP%] {
    margin: 14px 12px 0;
  }
}

.know[_ngcontent-%COMP%] {
  padding: clamp(44px, 7vw, 90px) var(--%NS%side);
}
[data-feel=glass][_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .know[_ngcontent-%COMP%] {
  padding: clamp(24px, 4vw, 56px);
}
[data-feel=album][_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .know[_ngcontent-%COMP%] {
  padding: clamp(24px, 4vw, 56px);
}
[data-feel=lumen][_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .know[_ngcontent-%COMP%] {
  padding: clamp(30px, 5vw, 66px);
}
@media (width < 800px) {
  [data-feel=lumen][_nghost-%COMP%]   .know[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .know[_ngcontent-%COMP%] {
    padding: 26px 20px;
  }
}
.know[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  margin-bottom: 20px;
}

.details[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr));
  gap: 14px clamp(24px, 4vw, 64px);
}
.details[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {
  padding-top: 12px;
  border-top: 1px solid var(--%NS%line);
}
.details[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {
  font-weight: 700;
}

.story[_ngcontent-%COMP%] {
  padding: clamp(44px, 7vw, 90px) max(var(--%NS%side), 50% - 34ch);
  background: var(--%NS%wash);
}
[data-feel=journal][_nghost-%COMP%]   .story[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   .story[_ngcontent-%COMP%] {
  background: none;
}

.more[_ngcontent-%COMP%] {
  padding: clamp(44px, 7vw, 90px) var(--%NS%side);
}
.more[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: 24px;
}
@media (width < 800px) {
  .more[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
[data-feel=journal][_nghost-%COMP%]   .more[_ngcontent-%COMP%]   li[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   .more[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {
  rotate: -0.8deg;
}
[data-feel=glass][_nghost-%COMP%]   .more[_ngcontent-%COMP%]   li[_ngcontent-%COMP%], [data-feel=glass]   [_nghost-%COMP%]   .more[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {
  border-radius: 26px;
  background: var(--%NS%card);
  box-shadow: var(--%NS%rim), var(--%NS%drop);
  padding: 10px;
}
[data-feel=album][_nghost-%COMP%]   .more[_ngcontent-%COMP%]   li[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .more[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {
  border-radius: 26px;
  background: var(--%NS%card);
  box-shadow: var(--%NS%rim), var(--%NS%drop);
  padding: 10px;
}
[data-feel=album][_nghost-%COMP%]   .more[_ngcontent-%COMP%]   li[_ngcontent-%COMP%], [data-feel=album]   [_nghost-%COMP%]   .more[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {
  rotate: -0.7deg;
}
[data-feel=lumen][_nghost-%COMP%]   .more[_ngcontent-%COMP%]   li[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .more[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {
  isolation: isolate;
  border: 0;
  border-radius: var(--%NS%frame-radius);
  background: radial-gradient(75% 62% at 18% 112%, color-mix(in srgb, var(--%NS%light-1) var(--%NS%light-at-rest), transparent), transparent), radial-gradient(75% 55% at 92% 114%, color-mix(in srgb, var(--%NS%light-3) var(--%NS%light-at-rest), transparent), transparent), var(--%NS%card);
  box-shadow: inset 0 0 0 var(--%NS%frame-width) var(--%NS%frame);
  padding: var(--%NS%frame-width);
}
[data-feel=journal][_nghost-%COMP%]   .more[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:nth-child(even), [data-feel=journal]   [_nghost-%COMP%]   .more[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:nth-child(even) {
  rotate: 0.9deg;
}
[data-feel=album][_nghost-%COMP%]   .more[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:nth-child(even), [data-feel=album]   [_nghost-%COMP%]   .more[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:nth-child(even) {
  rotate: 0.7deg;
}

.photo[_ngcontent-%COMP%] {
  position: relative;
  overflow: hidden;
  height: clamp(210px, 24vw, 340px);
  border-radius: var(--%NS%radius);
}
[data-feel=journal][_nghost-%COMP%]   .photo[_ngcontent-%COMP%], [data-feel=journal]   [_nghost-%COMP%]   .photo[_ngcontent-%COMP%] {
  border: 10px solid var(--%NS%print);
  border-radius: 2px;
  box-shadow: 0 3px 14px var(--%NS%print-shadow);
}
[data-feel=lumen][_nghost-%COMP%]   .photo[_ngcontent-%COMP%], [data-feel=lumen]   [_nghost-%COMP%]   .photo[_ngcontent-%COMP%] {
  border-radius: calc(var(--%NS%frame-radius) - var(--%NS%frame-width));
}`]})},ei=Object.assign({"/src/content/places/abel-tasman.md":()=>N(()=>import(`./abel-tasman-D33dcskw.js`).then(e=>()=>e.default),[]),"/src/content/places/ha-giang.md":()=>N(()=>import(`./ha-giang-DY95f53M.js`).then(e=>()=>e.default),[]),"/src/content/places/katmandou.md":()=>N(()=>import(`./katmandou-CGysM-f9.js`).then(e=>()=>e.default),[]),"/src/content/places/lac-angelus.md":()=>N(()=>import(`./lac-angelus-C6APWFqs.js`).then(e=>()=>e.default),[]),"/src/content/places/ninh-binh.md":()=>N(()=>import(`./ninh-binh-czQvWiiz.js`).then(e=>()=>e.default),[]),"/src/content/places/padar.md":()=>N(()=>import(`./padar-CvFurTwX.js`).then(e=>()=>e.default),[]),"/src/content/places/roys-peak.md":()=>N(()=>import(`./roys-peak-WiFuFCEg.js`).then(e=>()=>e.default),[]),"/src/content/places/tegalalang.md":()=>N(()=>import(`./tegalalang-Dk9zBXru.js`).then(e=>()=>e.default),[]),"/src/content/places/tongariro.md":()=>N(()=>import(`./tongariro-CI_KTql_.js`).then(e=>()=>e.default),[]),"/src/content/places/trois-cols.md":()=>N(()=>import(`./trois-cols-CvBkh0PO.js`).then(e=>()=>e.default),[]),"/src/content/places/wallaman.md":()=>N(()=>import(`./wallaman-r459i9j9.js`).then(e=>()=>e.default),[]),"/src/content/places/whitehaven.md":()=>N(()=>import(`./whitehaven-LurK_qNX.js`).then(e=>()=>e.default),[])}),S=e=>ei[`/src/content/places/${e.paramMap.get(`slug`)}.md`],p=e=>{let t=S(e);return t?t():Promise.reject(Error(`There is no place at ${e.url.join(`/`)}`))},t={canActivate:[e=>!!S(e)||it()],title:async e=>`${(await p(e)).name} | 1001 Marches`,meta:async e=>{let t=await p(e);return at({title:t.name,text:t.summary,path:`lieux/${t.slug}`,place:t})},resolve:{place:p}},n=e;export{n as default,t as routeMeta};