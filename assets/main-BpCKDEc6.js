import{s as H,e as n,d as a,t as v,f as De,j as q,h as U,g as Ye,i as Ke,a as Oe,u as oe,b as W,k as re,m as ce,n as Xe}from"./comic-CLmDDaeL.js";const fe="trainer-progress-v1",be="trainer-intro-seen";function qe(){try{return JSON.parse(localStorage.getItem(fe))||{}}catch{return{}}}function ze(e){try{localStorage.setItem(fe,JSON.stringify(e))}catch{}}const Me=(e,t,o)=>`${e}/${t}/${o}`;function F(e,t,o){return qe()[Me(e,t,o)]||{tried:[],best:!1}}function Je(e,t,o,r,l){const m=qe(),h=Me(e,t,o),p=m[h]||{tried:[],best:!1},k=!p.first&&p.tried.length===0;return p.first||(p.first=p.tried[0]||r),p.tried.includes(r)||p.tried.push(r),l&&(p.best=!0),p.done=!0,m[h]=p,ze(m),k}function We(){try{localStorage.removeItem(fe),localStorage.removeItem(be)}catch{}}function Ve(){try{return localStorage.getItem(be)==="1"}catch{return!0}}function Ge(){try{localStorage.setItem(be,"1")}catch{}}const Ie="trainer-theme",me=["brand","ink"];function Qe(){try{return localStorage.getItem(Ie)}catch{return null}}function Ce(){return document.documentElement.dataset.theme||"brand"}function Ze(){var r,l;const e=Qe(),t=(l=(r=H.config)==null?void 0:r.site)==null?void 0:l.defaultTheme,o=me.includes(e)?e:me.includes(t)?t:"brand";document.documentElement.dataset.theme=o}function et(e){if(me.includes(e)){document.documentElement.dataset.theme=e;try{localStorage.setItem(Ie,e)}catch{}}}function tt(){et(Ce()==="ink"?"brand":"ink")}function $e(e=""){const t=Ce()==="ink"?"themeBrand":"themeInk";return`<button class="theme-btn ${e}" data-theme-toggle title="${n(a("themeHint"))}">
    <span class="theme-btn__swatch" aria-hidden="true"></span>${n(a(t))}</button>`}function ye(e,t){e.querySelectorAll("[data-theme-toggle]").forEach(o=>o.addEventListener("click",()=>{tt(),t==null||t()}))}let he=null;function st(e){var o;const t=Number((o=e==null?void 0:e.analytics)==null?void 0:o.metrikaId);t&&(he=t,(function(r,l,m,h,p,k,g){r[p]=r[p]||function(){(r[p].a=r[p].a||[]).push(arguments)},r[p].l=1*new Date,k=l.createElement(m),g=l.getElementsByTagName(m)[0],k.async=1,k.src=h,g.parentNode.insertBefore(k,g)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym"),window.ym(t,"init",{trackHash:!0,clickmap:!1,webvisor:!1,trackLinks:!0,accurateTrackBounce:!0}))}function at(e,t){!he||typeof window.ym!="function"||window.ym(he,"params",{choice:{[e]:t}})}const nt=["А","Б","В","Г","Д","Е"],Ne=e=>`<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><path d="${e}" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,pe=Ne("M15 5l-7 7 7 7"),ot=Ne("M9 5l7 7-7 7"),Le="trainer-rotate-ok";function rt(e){return Array.isArray(e)?`<ul class="result__points">${e.map(t=>`<li>${v(t)}</li>`).join("")}</ul>`:`<p class="result__text">${v(e)}</p>`}function ct(e,t){const{universe:o,heroId:r,caseData:l,caseNumber:m,casesPath:h,nextPath:p,isLast:k,openModal:g}=t,f=o.folder,x=o.characters||{},w=l.frames||[],T=l.choice,s={phase:"note",i:0,option:null,j:0,jump:!1,revealUntil:0,b:0};let R=null;Ve()&&ve();let i=!1;e.innerHTML=`
  <div class="player ${sessionStorage.getItem(Le)?"rotate-ok":""}">
    <header class="player__bar">
      <a class="btn-icon" href="#${h}" aria-label="${n(a("toCases"))}">←</a>
      <div class="player__title"><span class="eyebrow">${n(a("caseNumber",{n:m}))}</span><strong>${v(l.title)}</strong></div>
      <ol class="dots" aria-hidden="true"></ol>
      <span class="player__theme"></span>
      <button class="btn-icon btn-icon--help" data-modal="help" aria-label="${n(a("help"))}">?</button>
    </header>
    <div class="player__stage"></div>
    <div class="rotate-hint" role="dialog" aria-modal="true">
      <div class="rotate-hint__phone" aria-hidden="true"></div>
      <h2>${n(a("rotateTitle"))}</h2>
      <p>${n(a("rotateText"))}</p>
      <button class="btn">${n(a("rotateAnyway"))}</button>
    </div>
  </div>`;const _=e.querySelector(".player"),b=e.querySelector(".player__stage"),C=e.querySelector(".dots");e.querySelector("[data-modal]").addEventListener("click",()=>g("help"));const c=e.querySelector(".player__theme"),u=()=>{c.innerHTML=$e("theme-btn--player"),ye(c,u)};u(),e.querySelector(".rotate-hint .btn").addEventListener("click",()=>{sessionStorage.setItem(Le,"1"),_.classList.add("rotate-ok")});const y=(d,$)=>{var E;return Ye(d,{chars:x,src:U(f,d.image),tag:$,camera:!!((E=d.shots)!=null&&E.length)&&$!==a("keyMoment")})};function M(d){var $;return($=d==null?void 0:d.shots)!=null&&$.length?[{wide:!0,start:!0},...d.shots,{wide:!0}]:[]}const I=d=>M(d).length;function B(d=!1){const $=X(),E=b.querySelector(".frame--cam"),K=M($);if(!E||!K.length)return;s.b=Math.min(s.b,K.length-1),E.classList.add("revealed");const L=K[s.b],j=E.querySelector(".cam");d&&(j.style.transition="none",requestAnimationFrame(()=>requestAnimationFrame(()=>j.style.transition=""))),j.style.transform=Ke(L.wide?null:L);let O=-1;K.slice(0,s.b+1).forEach(A=>A.line!=null&&(O=Math.max(O,A.line)));const N=L.wide&&!L.start;E.querySelectorAll(".cam > .bubble").forEach((A,P)=>{A.classList.toggle("is-hidden",!N&&P>O),A.classList.toggle("is-dim",!N&&L.line!=null&&P<L.line)})}const G=()=>De(b),ge=new ResizeObserver(()=>G());ge.observe(b);function ie(){const d=b.querySelector(".frame");if(!d)return;const $=d.querySelectorAll(".bubble, .caption").length;s.revealUntil=d.classList.contains("frame--cam")?0:performance.now()+450+$*650,requestAnimationFrame(()=>G());const E=d.querySelector("img");E&&!E.complete&&E.addEventListener("load",()=>G(),{once:!0})}function Re(){const d=b.querySelector(".frame");d&&d.classList.add("revealed"),s.revealUntil=0}function Q(d){for(const $ of d)$!=null&&$.image&&(new Image().src=U(f,$.image))}function Ue(){const d=[];w.forEach(($,E)=>d.push({kind:"frame",on:s.phase==="story"&&s.i===E,past:s.phase!=="note"&&(s.phase!=="story"||E<s.i)})),d.push({kind:"key",on:s.phase==="choice",past:s.phase==="outcome"||s.phase==="result"}),s.option?(s.option.frames.forEach(($,E)=>d.push({kind:"frame",on:s.phase==="outcome"&&s.j===E,past:s.phase==="result"||s.phase==="outcome"&&E<s.j})),d.push({kind:"end",on:s.phase==="result",past:!1})):d.push({kind:"end",on:!1,past:!1}),C.innerHTML=d.map($=>`<li class="dot dot--${$.kind} ${$.on?"is-on":""} ${$.past?"is-past":""}"></li>`).join("")}function se(d,{prev:$=!0,next:E=!0}={}){return`<div class="filmrow">
      <button class="navbtn navbtn--prev" ${$?"":"disabled"} aria-label="${n(a("prev"))}">${pe}</button>
      <div class="filmrow__frame">${d}</div>
      <button class="navbtn navbtn--next" ${E?"":"disabled"} aria-label="${n(a("next"))}">${ot}</button>
    </div>`}function Y(d=1){var $,E,K;if(Ue(),b.dataset.phase=s.phase,b.style.setProperty("--dir",d),clearTimeout(R),s.phase==="note")b.innerHTML=se(`<div class="blackcard blackcard--note"><p>${n(a("firstNote"))}</p><span class="blackcard__hint">${n(a("tapToStart"))}</span></div>`,{prev:!1}),Q(w.slice(0,2));else if(s.jump&&(s.phase==="story"||s.phase==="outcome")){const L=X();b.innerHTML=se(`<div class="blackcard blackcard--jump"><p>${v(L.timeJump)}</p></div>`,{prev:_e()}),Q([L]),R=setTimeout(()=>{s.jump&&X()===L&&Z()},1700)}else if(s.phase==="story")b.innerHTML=se(y(w[s.i]),{prev:_e()}),Q([w[s.i+1]||T.frame]),ie(),B(!0);else if(s.phase==="choice"){const L=F(o.id,r,l.id),j=T.prompt?q(T.prompt):a("defaultPrompt"),O=T.options.map((N,A)=>{const P=L.tried.includes(N.id);return`<li><button class="option ${P?N.best?"is-tried-best":"is-tried":""}" data-opt="${n(N.id)}" style="--k:${A}">
            <span class="option__letter">${nt[A]}</span>
            <span class="option__label">${v(N.label)}</span>
            ${P?`<span class="option__mark" title="${n(a("tried"))}">${N.best?"★":"✓"}</span>`:""}
          </button></li>`}).join("");b.innerHTML=`<div class="choice">
        <button class="navbtn navbtn--prev" ${w.length?"":"disabled"} aria-label="${n(a("prev"))}">${pe}</button>
        <div class="choice__frame">${y(T.frame,a("keyMoment"))}</div>
        <div class="choice__panel panel">
          <h2 class="choice__prompt">${n(j)}</h2>
          <ol class="options" data-count="${T.options.length}">${O}</ol>
        </div>
      </div>`,b.querySelectorAll(".option").forEach(N=>N.addEventListener("click",()=>ke(N.dataset.opt))),Q(T.options.map(N=>{var A;return(A=N.frames)==null?void 0:A[0]})),ie()}else if(s.phase==="outcome")b.innerHTML=se(y(s.option.frames[s.j],a("whatNext"))),Q([s.option.frames[s.j+1]]),ie(),B(!0);else if(s.phase==="result"){const L=s.option,j=!!L.best,O=L.verdict?q(L.verdict):j?a("verdictBest"):a("verdictNotBest"),N=L.frames[L.frames.length-1],A=ee=>`<button class="btn${ee?" btn--primary":""}" data-act="retry">↺ ${n(a("tryAgain"))}</button>`,P=ee=>`<a class="btn ${ee}" href="#${h}">${n(a("toCases"))}</a>`,Fe=ee=>`<a class="btn${ee?" btn--primary":""} btn--arrow btn--next" href="#${p}">${n(k?a("openSummary"):a("nextCase"))}</a>`;let de;p?de=`${A(!j)}${P("btn--ghost")}${Fe(j)}`:de=j?`${A(!1)}${P("btn--primary")}`:`${A(!0)}${P("btn--ghost")}`,b.innerHTML=`<div class="result">
        <button class="navbtn navbtn--prev" aria-label="${n(a("prev"))}">${pe}</button>
        <article class="result__card panel ${j?"is-best":"is-bad"}">
          <div class="result__top">
            ${N?`<img class="result__thumb" src="${U(f,N.image)}" alt=""/>`:""}
            <div>
              <p class="verdict"><span class="verdict__icon" aria-hidden="true">${j?"✔":"↺"}</span>${n(O)}</p>
              <p class="result__chosen"><span>${n(a("youChose"))}:</span> ${v(L.label)}</p>
            </div>
          </div>
          <h2 class="result__why">${n(a("why"))}</h2>
          ${rt(L.explanation)}
          ${j&&l.takeaway?`<div class="takeaway"><strong>💡 ${n(a("takeaway"))}</strong><p>${v(l.takeaway)}</p></div>`:""}
          ${j?`<p class="result__honest">${n(a("notMagic"))}</p>`:""}
          ${j&&k?`<p class="result__done">🎉 ${n(a("allDone"))}</p>`:""}
          <div class="result__actions">${de}</div>
        </article>
      </div>`;const ue=b.querySelector('[data-act="retry"]');ue==null||ue.addEventListener("click",()=>{s.phase="choice",Y(-1)})}($=b.querySelector(".navbtn--prev"))==null||$.addEventListener("click",L=>{L.stopPropagation(),le()}),(E=b.querySelector(".navbtn--next"))==null||E.addEventListener("click",L=>{L.stopPropagation(),Z()}),(K=b.querySelector(".filmrow__frame"))==null||K.addEventListener("click",()=>{if(i){i=!1;return}Z()})}function X(){return s.phase==="story"?w[s.i]:s.phase==="outcome"?s.option.frames[s.j]:null}function ae(){s.b=0;const d=X();s.jump=!!(d&&q(d.timeJump))}function _e(){return!(s.phase==="story"&&s.i===0)&&s.phase!=="note"}function ve(){w.length?(s.phase="story",s.i=0,ae()):s.phase="choice"}function ke(d){const $=T.options.find(E=>E.id===d);$&&($.frames=$.frames||[],s.option=$,Je(o.id,r,l.id,$.id,!!$.best)&&at(l.id,$.id),$.frames.length?(s.phase="outcome",s.j=0,ae()):s.phase="result",Y(1))}function Z(){if(s.phase==="note"){Ge(),ve(),Y(1);return}if(s.jump){s.jump=!1,Y(1);return}if((s.phase==="story"||s.phase==="outcome"||s.phase==="choice")&&performance.now()<s.revealUntil){Re();return}if((s.phase==="story"||s.phase==="outcome")&&s.b<I(X())-1){s.b++,B();return}if(s.phase==="story")s.i<w.length-1?(s.i++,ae()):s.phase="choice";else if(s.phase==="outcome")s.j<s.option.frames.length-1?(s.j++,ae()):s.phase="result";else return;Y(1)}function le(){if(s.jump=!1,(s.phase==="story"||s.phase==="outcome")&&s.b>0&&I(X())){s.b--,B();return}if(s.b=99,s.phase==="story")if(s.i>0)s.i--;else return Y(-1);else if(s.phase==="choice"){if(!w.length)return;s.phase="story",s.i=w.length-1}else if(s.phase==="outcome")s.j>0?s.j--:s.phase="choice";else if(s.phase==="result")s.option.frames.length?(s.phase="outcome",s.j=s.option.frames.length-1):s.phase="choice";else return;Y(-1)}function we(d){if(document.querySelector("dialog[open]"))return;const $=d.target.tagName;if(d.key==="ArrowRight"||(d.key===" "||d.key==="Enter")&&$!=="BUTTON"&&$!=="A")d.preventDefault(),Z();else if(d.key==="ArrowLeft")d.preventDefault(),le();else if(d.key==="Escape")location.hash="#"+h;else if(s.phase==="choice"&&/^[1-6]$/.test(d.key)){const E=T.options[Number(d.key)-1];E&&ke(E.id)}}let ne=null,Ee=null;const Be=d=>{ne=d.clientX,Ee=d.clientY,i=!1},Pe=d=>{if(ne==null)return;const $=d.clientX-ne,E=d.clientY-Ee;ne=null,Math.abs($)>60&&Math.abs($)>Math.abs(E)*1.5&&s.phase!=="result"&&(i=!0,$<0?Z():le())};return document.addEventListener("keydown",we),b.addEventListener("pointerdown",Be),b.addEventListener("pointerup",Pe),Y(1),()=>{ge.disconnect(),clearTimeout(R),document.removeEventListener("keydown",we)}}const S=document.getElementById("app");let z=null;async function J(){z&&(z(),z=null);const e=location.hash.replace(/^#\/?/,"").split("/").filter(Boolean).map(decodeURIComponent);try{if(e.length===0)return await mt();if(e[0]==="worlds")return ft();if(e[0]==="w"&&e.length===2)return await bt(e[1]);if(e[0]==="w"&&e[2]==="h"&&e.length===4)return await Te(e[1],e[3]);if(e[0]==="w"&&e[2]==="h"&&e[4]==="e"&&e.length===6)return await Te(e[1],e[3],e[5]);if(e[0]==="w"&&e[2]==="h"&&e[4]==="summary"&&e.length===5)return await $t(e[1],e[3]);if(e[0]==="w"&&e[2]==="h"&&e[4]==="c"&&e.length===6)return await yt(e[1],e[3],e[5]);D(a("notFound"),{notFound:!0})}catch(t){console.error(t),D(a("loadError"))}}const te=(e,t)=>`/w/${encodeURIComponent(e)}/h/${encodeURIComponent(t)}`;function Se({back:e}={}){const t=H.config.languages||[];return`
  <header class="topbar">
    ${e?`<a class="btn-icon" href="#${e}" aria-label="${n(a("back"))}">←</a>`:""}
    <a class="brand" href="#/">
      <span class="brand__mark" aria-hidden="true"></span>
      <span class="brand__name">${v(H.config.site.title)}</span>
    </a>
    <nav class="topbar__nav">
      ${$e()}
      <button class="link-btn" data-modal="about">${n(a("about"))}</button>
      <button class="link-btn link-btn--help" data-modal="help">${n(a("help"))}</button>
      ${t.length>1?`<select class="lang" aria-label="${n(a("language"))}">${t.map(o=>`<option value="${o}" ${o===H.lang?"selected":""}>${o.toUpperCase()}</option>`).join("")}</select>`:""}
    </nav>
  </header>`}const je=e=>`tel:${n(q(e).replace(/[^\d+]/g,""))}`;function it(){const e=H.config.site.help;return e?`<aside class="helpbox">
    <strong>${v(e.title)}</strong>
    <p>${v(e.text)}</p>
    ${e.phone?`<div class="helpbox__call">
            <a class="helpbox__phone" href="${je(e.phone)}">📞 ${v(e.phone)}</a>
            ${e.hours?`<span class="helpbox__hours">${v(e.hours)}</span>`:""}
            ${e.chatUrl?`<a class="helpbox__chat" href="${n(q(e.chatUrl))}" target="_blank" rel="noopener">${n(a("helpChat"))}</a>`:""}
          </div>`:""}
  </aside>`:""}function lt(){const e=H.config.site.parent;if(!(e!=null&&e.name))return"";const t=v(e.name);return`<p class="footer__parent">${n(a("parentProject"))} ${e.url?`<a href="${n(q(e.url))}" target="_blank" rel="noopener">${t}</a>`:t}</p>`}function V(e,t={}){S.className=t.stage?"page page--stage":"page",S.innerHTML=t.stage?`${Se(t)}<main class="main main--stage">${e}</main>`:`${Se(t)}<main class="main">${e}</main><footer class="footer">${it()}<button class="link-btn footer__about" data-modal="about">${n(a("about"))}</button>${lt()}</footer>`,dt(),window.scrollTo(0,0)}function dt(){S.querySelectorAll("[data-modal]").forEach(t=>t.addEventListener("click",()=>Ae(t.dataset.modal))),ye(S,J);const e=S.querySelector(".lang");e&&e.addEventListener("change",async()=>{await Xe(e.value),J()})}function Ae(e){var h,p;const t=H.config.site,o=e==="help"?t.help:t.about;if(!o)return;const r=document.createElement("dialog");r.className=`modal modal--${e}`;const l=e==="about"&&((h=H.config.analytics)!=null&&h.metrikaId)&&t.about.statsNote?`<p class="modal__note">${v(t.about.statsNote)}</p>`:"",m=e==="about"?`<div class="modal__reset"><button class="btn btn--small" data-act="reset">${n(a("resetProgress"))}</button><span class="modal__resetdone" hidden>${n(a("resetDone"))}</span></div>`:"";r.innerHTML=`<div class="modal__panel">
    <h2>${v(o.title)}</h2>
    <p>${v(o.text)}</p>
    ${o.phone?`<p class="modal__call"><a class="helpbox__phone" href="${je(o.phone)}">📞 ${v(o.phone)}</a>
            ${o.hours?`<span class="modal__hours">${v(o.hours)}</span>`:""}</p>
           ${o.chatUrl?`<p><a href="${n(q(o.chatUrl))}" target="_blank" rel="noopener">${n(a("helpChat"))}</a></p>`:""}`:""}
    ${l}
    ${e==="about"?`<div class="modal__theme">${$e()}</div>`:""}
    ${m}
    <button class="modal__close" value="close">${n(a("close"))}</button>
  </div>`,document.body.appendChild(r),r.querySelector(".modal__close").addEventListener("click",()=>r.close()),ye(r,()=>{r.close(),J()}),(p=r.querySelector('[data-act="reset"]'))==null||p.addEventListener("click",k=>{We(),k.currentTarget.disabled=!0,r.querySelector(".modal__resetdone").hidden=!1}),r.addEventListener("close",()=>{r.remove(),e==="about"&&r.querySelector(".modal__resetdone:not([hidden])")&&!S.classList.contains("player-root")&&J()}),r.addEventListener("click",k=>{k.target===r&&r.close()}),r.showModal()}function D(e,{notFound:t=!1}={}){const o=t&&H.config.site.notFoundImage?`<img class="message__img" src="${U("",q(H.config.site.notFoundImage))}" alt=""/>`:"";V(`<section class="section section--message">${o}<p class="message">${n(e)}</p><a class="btn btn--primary" href="#/">${n(a("home"))}</a></section>`)}async function ut(){const e=oe().filter(r=>r.status==="open");if(e.length!==1)return"/worlds";const t=await W(e[0].id),o=((t==null?void 0:t.heroes)||[]).filter(r=>r.playable);return o.length===1?te(t.id,o[0].character):`/w/${encodeURIComponent(t.id)}`}const pt=e=>{const t=e%10,o=e%100;return a(t===1&&o!==11?"story1":t>=2&&t<=4&&(o<12||o>14)?"story2":"story5")};async function mt(){const e=oe().find(i=>i.status==="open"),t=e&&await W(e.id);if(!t)return D(a("loadError"));const o=t.heroes.filter(i=>i.issue),r=await Promise.all(o.map(async i=>{if(!i.playable)return null;const _=(await re(t,await ce(t,i.character))).map(b=>b.id);return{total:_.length,done:_.filter(b=>F(t.id,i.character,b).done).length}})),l=n(q(H.config.site.title)),m=o.map((i,_)=>{var M;const b=t.characters[i.character]||{},C=_+1,c=i.playable&&((M=r[_])==null?void 0:M.total)>0,u=r[_],y=c?u.done?a("progress",{done:u.done,total:u.total}):a("issueStories",{world:q(t.title),count:`${u.total} ${pt(u.total)}`}):a("issueDrawing");return{n:C,open:c,hook:q(i.tagline),href:"#"+te(t.id,i.character),html:`<button type="button" class="cv ${c?"":"cv--soon"}" data-i="${_}" aria-label="${n(a("issueNo",{n:C}))}: ${n(q(b.name))}">
        <span class="cv__mast">${l}</span>
        <span class="cv__meta"><span>${n(a("issueNo",{n:C}))}</span><span>${n(a("issueFree"))}</span></span>
        <span class="cv__art"><img src="${U(t.folder,i.issue.cover)}" alt="" ${_>2?'loading="lazy"':""}/>
          ${i.issue.quote?`<span class="cv__bb">${v(i.issue.quote)}</span>`:""}
          ${c?`<span class="cv__star">${n(a("issueNew")).replace(" ","<br>")}</span>`:`<span class="cv__stamp">${n(a("soon"))}</span>`}</span>
        <span class="cv__name">${v(b.name)}</span>
        <span class="cv__sub"><span>${n(y)}</span></span>
      </button>`}});V(`<section class="issues">
      <div class="rack">
        ${m.map(i=>i.html).join("")}
        <button class="rack__arr rack__arr--prev" type="button" aria-label="${n(a("prevIssue"))}">‹</button>
        <button class="rack__arr rack__arr--next" type="button" aria-label="${n(a("nextIssue"))}">›</button>
      </div>
      <div class="issues__under">
        <p class="issues__hook"></p>
        <a class="issues__go" href="#"></a>
        <button class="issues__about" type="button" data-modal="about">${n(a("about"))}</button>
      </div>
    </section>`,{stage:!0});const h=[...S.querySelectorAll(".cv")],p=S.querySelector(".issues__go"),k=S.querySelector(".issues__hook");let g=Math.max(0,m.findIndex(i=>i.open));const f=()=>{h.forEach((_,b)=>{const C=b-g,c=Math.abs(C),u=Math.sign(C),[y,M,I]=[["0px",1,0],["calc(var(--h) * .58)",.8,4],["calc(var(--h) * 1.02)",.64,8]][Math.min(c,2)];_.style.setProperty("--x",c?`calc(${u} * ${y})`:"0px"),_.style.setProperty("--s",M),_.style.setProperty("--rot",`${u*I}deg`),_.style.zIndex=10-c,_.style.opacity=c>2?0:1,_.style.pointerEvents=c>2?"none":"",_.tabIndex=c?-1:0});const i=m[g];k.textContent=i.hook,p.textContent=a(i.open?"issueRead":"issueSoon",{n:i.n}),p.classList.toggle("is-soon",!i.open),p.setAttribute("href",i.open?i.href:"#/"),p.toggleAttribute("aria-disabled",!i.open)},x=i=>{g=(g+i+m.length)%m.length,f()};h.forEach((i,_)=>i.addEventListener("click",()=>{if(_!==g)return g=_,f();m[_].open&&(location.hash=m[_].href)})),S.querySelector(".rack__arr--prev").addEventListener("click",()=>x(-1)),S.querySelector(".rack__arr--next").addEventListener("click",()=>x(1));const w=i=>{document.querySelector("dialog[open], .noise:not(.is-gone)")||(i.key==="ArrowLeft"&&x(-1),i.key==="ArrowRight"&&x(1))};document.addEventListener("keydown",w);let T=null;const s=S.querySelector(".rack");s.addEventListener("pointerdown",i=>T=i.clientX),s.addEventListener("pointerup",i=>{T!=null&&Math.abs(i.clientX-T)>50&&x(i.clientX<T?1:-1),T=null}),f();const R=ht();z=()=>{document.removeEventListener("keydown",w),R()}}const xe="tno-noise-seen";function ht(){var i,_;const e=H.config.site,t=(e.noise||[]).map(q);let o=!1;try{o=sessionStorage.getItem(xe)==="1"}catch{}if(new URLSearchParams(location.search).has("intro")&&(o=!1),!t.length||o)return()=>{};const r=document.createElement("div");r.className=matchMedia("(prefers-reduced-motion: reduce)").matches?"noise noise--calm":"noise",r.innerHTML=`<div class="noise__calm"><div><b>${v(((i=e.calm)==null?void 0:i.title)||e.title)}</b><span>${v(((_=e.calm)==null?void 0:_.text)||"")}</span></div></div>
    <button class="noise__skip" type="button">${n(a("skip"))}</button>`,document.body.appendChild(r),document.body.classList.add("noise-on");const l=[],m=(b,C)=>l.push(setTimeout(b,C)),h=matchMedia("(orientation: portrait) and (max-width: 600px)");let p=!1,k=!1;const g=()=>{if(!k){k=!0,l.forEach(clearTimeout),h.removeEventListener("change",R),document.removeEventListener("keydown",f);try{sessionStorage.setItem(xe,"1")}catch{}r.classList.add("is-gone"),document.body.classList.remove("noise-on"),setTimeout(()=>r.remove(),900)}},f=b=>b.key==="Escape"&&g();document.addEventListener("keydown",f),r.querySelector(".noise__skip").addEventListener("click",g);let x=7;const w=()=>(x=x*16807%2147483647)/2147483647,T=()=>{const b=t.map(u=>[w(),u]).sort((u,y)=>u[0]-y[0]).map(u=>u[1]),c=[...t.map(u=>[u,!1]),...b.map(u=>[u,!0])].map(([u,y],M)=>{const I=document.createElement("div");I.className="noise__b",I.textContent=u;const G=(!y&&w()<.3?30+w()*22:y?12+w()*10:16+w()*14)/7.2;return I.style.cssText=`left:${8+w()*84}%;top:${10+w()*80}%;--r:${(w()-.5)*16}deg;--fs:${G}vh;--tl:${15+w()*55}%`,r.insertBefore(I,r.firstChild),I});c.forEach((u,y)=>m(()=>{u.classList.add("is-on"),c.slice(0,Math.max(0,y-10)).forEach(M=>M.classList.add("is-dim"))},300+Math.round(4600*Math.pow(y/c.length,.7)))),c.forEach((u,y)=>m(()=>u.classList.add("is-off"),5300+y*12)),m(()=>r.querySelector(".noise__calm").classList.add("is-on"),6900),m(g,9200)},s=h.matches;function R(){h.matches||p||(p=!0,setTimeout(()=>!k&&T(),s?2e3:0))}return h.addEventListener("change",R),R(),g}function ft(){const e=oe().map(t=>{const o=t.status==="open";return`<li>
        <a class="card panel ${o?"":"is-locked"}" ${o?`href="#/w/${encodeURIComponent(t.id)}"`:'aria-disabled="true"'} data-world="${n(t.id)}">
          <div class="card__img"><img src="${U("",t.cover||(t.folder?t.folder+"/cover.svg":""))}" alt="" loading="lazy"/>${o?"":`<span class="lock">🔒 ${n(a("soon"))}</span>`}</div>
          <div class="card__body">
            <h3 class="card__title" data-title></h3>
            <p data-desc></p>
          </div>
        </a>
      </li>`}).join("");V(`<section class="section">
      <h1 class="section__title">${n(a("chooseWorld"))}</h1>
      <p class="section__hint">${n(a("chooseWorldHint"))}</p>
      <ul class="grid grid--worlds">${e}</ul>
    </section>`,{back:"/"});for(const t of oe()){const o=S.querySelector(`[data-world="${CSS.escape(t.id)}"]`),r=(l,m)=>{o.querySelector("[data-title]").textContent=q(l),o.querySelector("[data-desc]").textContent=q(m)};t.status==="open"?W(t.id).then(l=>l&&r(t.title||l.title,t.description||l.description)):r(t.title,t.description)}S.querySelectorAll(".is-locked").forEach(t=>t.addEventListener("click",o=>o.preventDefault()))}async function bt(e){const t=await W(e);if(!t)return D(a("notFound"));const o=await Promise.all(t.heroes.map(async l=>l.playable?re(t,await ce(t,l.character)):[])),r=t.heroes.map((l,m)=>{const h=t.characters[l.character]||{},p=`#/w/${encodeURIComponent(e)}/h/${encodeURIComponent(l.character)}`,k=o[m].map(x=>x.id),g=k.length,f=k.filter(x=>F(e,l.character,x).done).length;return`<li>
        <a class="hero panel ${l.playable?"":"is-locked"}" ${l.playable?`href="${p}"`:'aria-disabled="true"'} style="--c:${n(h.color||"#888")}">
          <div class="hero__portrait">${h.portrait?`<img src="${U(t.folder,h.portrait)}" alt="" loading="lazy"/>`:""}
            ${l.playable?"":`<span class="lock">🔒 ${n(a("soon"))}</span>`}</div>
          <div class="hero__body">
            <h3 class="hero__name">${v(h.name)}</h3>
            <p class="hero__role">${v(h.role)}</p>
            <p class="hero__tag">${v(l.tagline)}</p>
            ${l.playable?`<span class="btn btn--primary btn--small btn--arrow">${n(a("play"))}</span>${g?`<span class="hero__progress">${n(a("progress",{done:f,total:g}))}</span>`:""}`:`<span class="hero__soon">${n(a("locked"))}</span>`}
          </div>
        </a>
      </li>`}).join("");V(`<section class="section">
      <p class="eyebrow">${v(t.title)}</p>
      <h1 class="section__title">${n(a("chooseHero"))}</h1>
      <p class="section__hint">${n(a("chooseHeroHint"))}</p>
      <ul class="grid grid--heroes">${r}</ul>
    </section>`,{back:"/worlds"}),S.querySelectorAll(".is-locked").forEach(l=>l.addEventListener("click",m=>m.preventDefault()))}async function He(e,t){const o=await W(e),r=o==null?void 0:o.heroes.find(m=>m.character===t);if(!r||!r.playable)return null;const l=(await re(o,await ce(o,t))).map(m=>({...m.data,id:m.id}));return{uni:o,hero:r,c:o.characters[t]||{},cases:l}}async function Te(e,t,o){const r=await He(e,t);if(!r)return D(a("notFound"),{notFound:!0});const{uni:l,hero:m,c:h,cases:p}=r,k=te(e,t);if(!p.length)return D(a("noCases"));const g=[...p.map((c,u)=>({kind:"case",cs:c,n:u+1})),{kind:"summary"}];let f;o==="summary"?f=g.length-1:o?f=Math.max(0,p.findIndex(c=>c.id===o)):(f=p.findIndex(c=>!F(e,t,c.id).done),f<0&&(f=g.length-1));const x=await ut()===k?"/":`/w/${encodeURIComponent(e)}`,w=n(h.color||"#888"),T=c=>{var u,y;return c.kind==="case"?U(l.folder,c.cs.cover||((y=(u=c.cs.frames)==null?void 0:u[0])==null?void 0:y.image)):h.portrait?U(l.folder,h.portrait):""};V(`<section class="stage2" style="--c:${w}" aria-label="${n(a("cases"))}">
      <div class="stage2__slide" aria-live="polite"></div>
      <button class="stage2__turn stage2__turn--prev" data-go="-1" aria-label="${n(a("prev"))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
      <button class="stage2__turn stage2__turn--next" data-go="1" aria-label="${n(a("next"))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
      <nav class="stage2__strip" aria-label="${n(a("cases"))}">
        <ol>${g.map((c,u)=>{const y=c.kind==="case"?F(e,t,c.cs.id):null,M=c.kind==="case"?q(c.cs.title):a("summary"),I=y!=null&&y.best?" ★":y!=null&&y.done?" ✓":"",B=c.kind==="case"?`${a("caseNumber",{n:c.n})}: ${M}`:M;return`<li><button class="mini2 ${c.kind==="summary"?"mini2--end":""}" data-n="${u}" aria-label="${n(B)}">
            ${c.kind==="case"?`<img src="${T(c)}" alt="" loading="lazy"/>`:""}
            <span>${c.kind==="case"?`<b>${c.n}</b>`:""}<i>${n(M)}</i>${I}</span></button></li>`}).join("")}</ol></nav>
    </section>`,{back:x,stage:!0});const s=S.querySelector(".stage2__slide");h.portrait&&`${U(l.folder,h.portrait)}`,`${v(h.name)}`;const R=c=>{if(c.kind==="summary"){const I=p.filter(B=>F(e,t,B.id).best).length;return`<article class="slide2 slide2--summary">
        ${h.portrait?`<img class="slide2__art" src="${U(l.folder,h.portrait)}" alt=""/>`:""}
        <div class="cap2">
          <h1 class="cap2__title">${n(a("summaryTitle",{name:q(h.name)}))}</h1>
          <p class="cap2__sum">${n(a("summaryFound",{done:I,total:p.length}))}</p>
          <div class="cap2__meta"><a class="btn btn--primary btn--big btn--arrow" href="#${k}/summary">${n(a("openSummary"))}</a></div>
        </div>
      </article>`}const u=c.cs,y=F(e,t,u.id),M=y.best?`<span class="badge badge--best">★ ${n(a("completedBest"))}</span>`:y.done?`<span class="badge">${n(a("completed"))}</span>`:"";return`<article class="slide2">
      <img class="slide2__art" src="${T(c)}" alt=""/>
      <div class="cap2">
        <h1 class="cap2__title">${v(u.title)}</h1>
        <p class="cap2__sum">${v(u.summary)}</p>
        <div class="cap2__meta"><a class="btn btn--primary btn--big btn--arrow" href="#${k}/c/${encodeURIComponent(u.id)}">${n(y.done?a("replay"):a("play"))}</a>${M}</div>
      </div>
    </article>`},i=(c,u=0)=>{f=Math.min(Math.max(c,0),g.length-1);const y=g[f];s.innerHTML=R(y),s.style.setProperty("--dir",u),s.firstElementChild.classList.toggle("is-moving",u!==0),S.querySelectorAll(".mini2").forEach(I=>I.setAttribute("aria-current",String(Number(I.dataset.n)===f))),S.querySelector(".stage2__turn--prev").disabled=f===0,S.querySelector(".stage2__turn--next").disabled=f===g.length-1;const M=y.kind==="summary"?"summary":y.cs.id;history.replaceState(null,"",`#${k}/e/${encodeURIComponent(M)}`)};S.querySelectorAll("[data-go]").forEach(c=>c.addEventListener("click",()=>i(f+Number(c.dataset.go),Number(c.dataset.go)))),S.querySelectorAll(".mini2").forEach(c=>c.addEventListener("click",()=>i(Number(c.dataset.n),Math.sign(Number(c.dataset.n)-f))));let _=null,b=null;s.addEventListener("pointerdown",c=>{_=c.clientX,b=c.clientY}),s.addEventListener("pointerup",c=>{if(_==null)return;const u=c.clientX-_,y=c.clientY-b;_=null,Math.abs(u)>60&&Math.abs(u)>Math.abs(y)*1.5&&i(f+(u<0?1:-1),u<0?1:-1)});const C=c=>{document.querySelector("dialog[open]")||/INPUT|SELECT|TEXTAREA/.test(c.target.tagName)||(c.key==="ArrowRight"?i(f+1,1):c.key==="ArrowLeft"&&i(f-1,-1))};document.addEventListener("keydown",C),z=()=>document.removeEventListener("keydown",C),i(f)}async function $t(e,t){const o=await He(e,t);if(!o)return D(a("notFound"),{notFound:!0});const{uni:r,c:l,cases:m}=o,h=te(e,t);let p=0;const k=m.map((f,x)=>{var _,b;const w=F(e,t,f.id);w.best&&p++;const T=w.first||w.tried[0],s=(b=(_=f.choice)==null?void 0:_.options)==null?void 0:b.find(C=>C.id===T),R=`#${h}/c/${encodeURIComponent(f.id)}`,i=w.best?`<span class="badge badge--best">★ ${n(a("completedBest"))}</span>`:w.done?`<a class="btn btn--small" href="${R}">↺ ${n(a("tryAgain"))}</a>`:`<a class="btn btn--small btn--primary btn--arrow" href="${R}">${n(a("play"))}</a>`;return`<li class="summary__row panel">
        <span class="summary__num">${x+1}</span>
        <div class="summary__text">
          <strong>${v(f.title)}</strong>
          <span>${s?`${n(a("firstChoice"))}: ${v(s.label)}`:n(a("notStarted"))}</span>
        </div>
        ${i}
      </li>`}).join(""),g=m.filter(f=>F(e,t,f.id).best&&f.takeaway).map(f=>`<li class="strategy panel"><strong>${v(f.title)}</strong><p>${v(f.takeaway)}</p></li>`).join("");V(`<section class="section summary">
      <p class="eyebrow">${n(a("summary"))} · ${v(r.title)}</p>
      <h1 class="section__title">${n(a("summaryTitle",{name:q(l.name)}))}</h1>
      <p class="section__hint">${n(a("summaryFound",{done:p,total:m.length}))}</p>
      <ol class="summary__list">${k}</ol>
      <h2 class="section__sub">${n(a("strategies"))}</h2>
      ${g?`<ul class="grid strategies">${g}</ul>`:`<p class="section__hint">${n(a("strategiesEmpty"))}</p>`}
      <p class="summary__honest">${n(a("notMagic"))}</p>
    </section>`,{back:`${h}/e/summary`})}async function yt(e,t,o){var f;const r=await W(e),l=r==null?void 0:r.heroes.find(x=>x.character===t);if(!l||!l.playable)return D(a("notFound"),{notFound:!0});const m=await re(r,await ce(r,t)),h=m.findIndex(x=>x.id===o);if(h<0)return D(a("notFound"),{notFound:!0});const p={...m[h].data,id:o},k=(f=m[h+1])==null?void 0:f.id,g=te(e,t);S.className="player-root",z=ct(S,{universe:r,heroId:t,caseData:p,caseNumber:h+1,casesPath:`${g}/e/${encodeURIComponent(o)}`,nextPath:k?`${g}/c/${encodeURIComponent(k)}`:`${g}/summary`,isLast:!k,openModal:Ae})}function gt(){const e=document.createElement("div");e.className="rotate2",e.setAttribute("role","dialog"),e.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <rect x="38" y="14" width="44" height="78" rx="7" stroke-width="5" transform="rotate(-8 60 53)"/>
      <rect class="rotate2__new" x="22" y="70" width="78" height="40" rx="7" stroke-width="5"/>
      <path d="M96 22 q16 18 6 40" stroke-width="5"/><path d="M93 56 l9 7 6-10" stroke-width="5"/>
    </svg>
    <h2>${n(a("rotateTitle"))}</h2>
    <p>${n(a("rotateText"))}</p>`,document.body.appendChild(e)}(async()=>{try{await Oe()}catch(e){console.error(e),S.innerHTML='<p class="message">Не удалось загрузить материалы. Обновите страницу.</p>';return}Ze(),gt(),st(H.config),document.title=`${q(H.config.site.title)} — ${q(H.config.site.subtitle)}`,window.addEventListener("hashchange",J),J()})();
