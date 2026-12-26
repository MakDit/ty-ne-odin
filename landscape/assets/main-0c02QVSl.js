import{s as F,e as n,d as a,t as _,f as ze,j as q,h as P,g as Je,i as Ve,a as We,u as oe,b as W,k as re,m as ce,n as Ge}from"./comic-CLmDDaeL.js";const be="trainer-progress-v1",$e="trainer-intro-seen";function qe(){try{return JSON.parse(localStorage.getItem(be))||{}}catch{return{}}}function Qe(e){try{localStorage.setItem(be,JSON.stringify(e))}catch{}}const Ie=(e,t,o)=>`${e}/${t}/${o}`;function D(e,t,o){return qe()[Ie(e,t,o)]||{tried:[],best:!1}}function Ze(e,t,o,c,l){const p=qe(),m=Ie(e,t,o),u=p[m]||{tried:[],best:!1},v=!u.first&&u.tried.length===0;return u.first||(u.first=u.tried[0]||c),u.tried.includes(c)||u.tried.push(c),l&&(u.best=!0),u.done=!0,p[m]=u,Qe(p),v}function et(){try{localStorage.removeItem(be),localStorage.removeItem($e)}catch{}}function tt(){try{return localStorage.getItem($e)==="1"}catch{return!0}}function st(){try{localStorage.setItem($e,"1")}catch{}}const Ce="trainer-theme",me=["brand","ink"];function at(){try{return localStorage.getItem(Ce)}catch{return null}}function Ne(){return document.documentElement.dataset.theme||"brand"}function nt(){var c,l;const e=at(),t=(l=(c=F.config)==null?void 0:c.site)==null?void 0:l.defaultTheme,o=me.includes(e)?e:me.includes(t)?t:"brand";document.documentElement.dataset.theme=o}function ot(e){if(me.includes(e)){document.documentElement.dataset.theme=e;try{localStorage.setItem(Ce,e)}catch{}}}function rt(){ot(Ne()==="ink"?"brand":"ink")}function ye(e=""){const t=Ne()==="ink"?"themeBrand":"themeInk";return`<button class="theme-btn ${e}" data-theme-toggle title="${n(a("themeHint"))}">
    <span class="theme-btn__swatch" aria-hidden="true"></span>${n(a(t))}</button>`}function ge(e,t){e.querySelectorAll("[data-theme-toggle]").forEach(o=>o.addEventListener("click",()=>{rt(),t==null||t()}))}const he=document.documentElement,je=he.requestFullscreen||he.webkitRequestFullscreen,Ae=!!je&&!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),ct=/iPhone|iPod/.test(navigator.userAgent),lt=()=>navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches,it=()=>document.fullscreenElement||document.webkitFullscreenElement,dt='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fs-btn__in" d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><path class="fs-btn__out" d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/></svg>';function He(){return lt()||!Ae&&!ct?"":`<button class="btn-icon fs-btn" type="button" data-fullscreen aria-label="${n(a("fullscreen"))}">${dt}</button>`}function Fe(e){e.querySelectorAll("[data-fullscreen]").forEach(t=>t.addEventListener("click",Ae?ut:pt))}async function ut(){var e,t;try{if(it()){await(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}await je.call(he,{navigationUI:"hide"}),await((t=(e=screen.orientation)==null?void 0:e.lock)==null?void 0:t.call(e,"landscape"))}catch{}}function pt(){const e=document.createElement("dialog");e.className="modal modal--homescreen";const t=["homeStep1","homeStep2","homeStep3"].map(o=>`<li>${n(a(o))}</li>`).join("");e.innerHTML=`<div class="modal__panel">
    <h2>${n(a("homeTitle"))}</h2>
    <p>${n(a("homeText"))}</p>
    <ol class="homesteps">${t}</ol>
    <button class="modal__close" value="close">${n(a("close"))}</button>
  </div>`,document.body.appendChild(e),e.querySelector(".modal__close").addEventListener("click",()=>e.close()),e.addEventListener("click",o=>o.target===e&&e.close()),e.addEventListener("close",()=>e.remove()),e.showModal()}let fe=null;function mt(e){var o;const t=Number((o=e==null?void 0:e.analytics)==null?void 0:o.metrikaId);t&&(fe=t,(function(c,l,p,m,u,v,g){c[u]=c[u]||function(){(c[u].a=c[u].a||[]).push(arguments)},c[u].l=1*new Date,v=l.createElement(p),g=l.getElementsByTagName(p)[0],v.async=1,v.src=m,g.parentNode.insertBefore(v,g)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym"),window.ym(t,"init",{trackHash:!0,clickmap:!1,webvisor:!1,trackLinks:!0,accurateTrackBounce:!0}))}function ht(e,t){!fe||typeof window.ym!="function"||window.ym(fe,"params",{choice:{[e]:t}})}const ft=["А","Б","В","Г","Д","Е"],Be=e=>`<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><path d="${e}" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,pe=Be("M15 5l-7 7 7 7"),bt=Be("M9 5l7 7-7 7"),Se="trainer-rotate-ok";function $t(e){return Array.isArray(e)?`<ul class="result__points">${e.map(t=>`<li>${_(t)}</li>`).join("")}</ul>`:`<p class="result__text">${_(e)}</p>`}function yt(e,t){const{universe:o,heroId:c,caseData:l,caseNumber:p,casesPath:m,nextPath:u,isLast:v,openModal:g}=t,h=o.folder,x=o.characters||{},k=l.frames||[],M=l.choice,s={phase:"note",i:0,option:null,j:0,jump:!1,revealUntil:0,b:0};let I=null;tt()&&ke();let d=!1;e.innerHTML=`
  <div class="player ${sessionStorage.getItem(Se)?"rotate-ok":""}">
    <header class="player__bar">
      <a class="btn-icon" href="#${m}" aria-label="${n(a("toCases"))}">←</a>
      <div class="player__title"><span class="eyebrow">${n(a("caseNumber",{n:p}))}</span><strong>${_(l.title)}</strong></div>
      <ol class="dots" aria-hidden="true"></ol>
      <span class="player__theme"></span>
      <button class="btn-icon btn-icon--help" data-modal="help" aria-label="${n(a("help"))}">?</button>
      ${He()}
    </header>
    <div class="player__stage"></div>
    <div class="rotate-hint" role="dialog" aria-modal="true">
      <div class="rotate-hint__phone" aria-hidden="true"></div>
      <h2>${n(a("rotateTitle"))}</h2>
      <p>${n(a("rotateText"))}</p>
      <button class="btn">${n(a("rotateAnyway"))}</button>
    </div>
  </div>`;const y=e.querySelector(".player"),f=e.querySelector(".player__stage"),N=e.querySelector(".dots");e.querySelector("[data-modal]").addEventListener("click",()=>g("help")),Fe(e);const T=e.querySelector(".player__theme"),r=()=>{T.innerHTML=ye("theme-btn--player"),ge(T,r)};r(),e.querySelector(".rotate-hint .btn").addEventListener("click",()=>{sessionStorage.setItem(Se,"1"),y.classList.add("rotate-ok")});const $=(i,b)=>{var E;return Je(i,{chars:x,src:P(h,i.image),tag:b,camera:!!((E=i.shots)!=null&&E.length)&&b!==a("keyMoment")})};function w(i){var b;return(b=i==null?void 0:i.shots)!=null&&b.length?[{wide:!0,start:!0},...i.shots,{wide:!0}]:[]}const C=i=>w(i).length;function B(i=!1){const b=z(),E=f.querySelector(".frame--cam"),K=w(b);if(!E||!K.length)return;s.b=Math.min(s.b,K.length-1),E.classList.add("revealed");const S=K[s.b],A=E.querySelector(".cam");i&&(A.style.transition="none",requestAnimationFrame(()=>requestAnimationFrame(()=>A.style.transition=""))),A.style.transform=Ve(S.wide?null:S);let X=-1;K.slice(0,s.b+1).forEach(H=>H.line!=null&&(X=Math.max(X,H.line)));const j=S.wide&&!S.start;E.querySelectorAll(".cam > .bubble").forEach((H,U)=>{H.classList.toggle("is-hidden",!j&&U>X),H.classList.toggle("is-dim",!j&&S.line!=null&&U<S.line)})}const R=()=>ze(f),_e=new ResizeObserver(()=>R());_e.observe(f);function le(){const i=f.querySelector(".frame");if(!i)return;const b=i.querySelectorAll(".bubble, .caption").length;s.revealUntil=i.classList.contains("frame--cam")?0:performance.now()+450+b*650,requestAnimationFrame(()=>R());const E=i.querySelector("img");E&&!E.complete&&E.addEventListener("load",()=>R(),{once:!0})}function De(){const i=f.querySelector(".frame");i&&i.classList.add("revealed"),s.revealUntil=0}function Q(i){for(const b of i)b!=null&&b.image&&(new Image().src=P(h,b.image))}function Oe(){const i=[];k.forEach((b,E)=>i.push({kind:"frame",on:s.phase==="story"&&s.i===E,past:s.phase!=="note"&&(s.phase!=="story"||E<s.i)})),i.push({kind:"key",on:s.phase==="choice",past:s.phase==="outcome"||s.phase==="result"}),s.option?(s.option.frames.forEach((b,E)=>i.push({kind:"frame",on:s.phase==="outcome"&&s.j===E,past:s.phase==="result"||s.phase==="outcome"&&E<s.j})),i.push({kind:"end",on:s.phase==="result",past:!1})):i.push({kind:"end",on:!1,past:!1}),N.innerHTML=i.map(b=>`<li class="dot dot--${b.kind} ${b.on?"is-on":""} ${b.past?"is-past":""}"></li>`).join("")}function se(i,{prev:b=!0,next:E=!0}={}){return`<div class="filmrow">
      <button class="navbtn navbtn--prev" ${b?"":"disabled"} aria-label="${n(a("prev"))}">${pe}</button>
      <div class="filmrow__frame">${i}</div>
      <button class="navbtn navbtn--next" ${E?"":"disabled"} aria-label="${n(a("next"))}">${bt}</button>
    </div>`}function Y(i=1){var b,E,K;if(Oe(),f.dataset.phase=s.phase,f.style.setProperty("--dir",i),clearTimeout(I),s.phase==="note")f.innerHTML=se(`<div class="blackcard blackcard--note"><p>${n(a("firstNote"))}</p><span class="blackcard__hint">${n(a("tapToStart"))}</span></div>`,{prev:!1}),Q(k.slice(0,2));else if(s.jump&&(s.phase==="story"||s.phase==="outcome")){const S=z();f.innerHTML=se(`<div class="blackcard blackcard--jump"><p>${_(S.timeJump)}</p></div>`,{prev:ve()}),Q([S]),I=setTimeout(()=>{s.jump&&z()===S&&Z()},1700)}else if(s.phase==="story")f.innerHTML=se($(k[s.i]),{prev:ve()}),Q([k[s.i+1]||M.frame]),le(),B(!0);else if(s.phase==="choice"){const S=D(o.id,c,l.id),A=M.prompt?q(M.prompt):a("defaultPrompt"),X=M.options.map((j,H)=>{const U=S.tried.includes(j.id);return`<li><button class="option ${U?j.best?"is-tried-best":"is-tried":""}" data-opt="${n(j.id)}" style="--k:${H}">
            <span class="option__letter">${ft[H]}</span>
            <span class="option__label">${_(j.label)}</span>
            ${U?`<span class="option__mark" title="${n(a("tried"))}">${j.best?"★":"✓"}</span>`:""}
          </button></li>`}).join("");f.innerHTML=`<div class="choice">
        <button class="navbtn navbtn--prev" ${k.length?"":"disabled"} aria-label="${n(a("prev"))}">${pe}</button>
        <div class="choice__frame">${$(M.frame,a("keyMoment"))}</div>
        <div class="choice__panel panel">
          <h2 class="choice__prompt">${n(A)}</h2>
          <ol class="options" data-count="${M.options.length}">${X}</ol>
        </div>
      </div>`,f.querySelectorAll(".option").forEach(j=>j.addEventListener("click",()=>we(j.dataset.opt))),Q(M.options.map(j=>{var H;return(H=j.frames)==null?void 0:H[0]})),le()}else if(s.phase==="outcome")f.innerHTML=se($(s.option.frames[s.j],a("whatNext"))),Q([s.option.frames[s.j+1]]),le(),B(!0);else if(s.phase==="result"){const S=s.option,A=!!S.best,X=S.verdict?q(S.verdict):A?a("verdictBest"):a("verdictNotBest"),j=S.frames[S.frames.length-1],H=ee=>`<button class="btn${ee?" btn--primary":""}" data-act="retry">↺ ${n(a("tryAgain"))}</button>`,U=ee=>`<a class="btn ${ee}" href="#${m}">${n(a("toCases"))}</a>`,Xe=ee=>`<a class="btn${ee?" btn--primary":""} btn--arrow btn--next" href="#${u}">${n(v?a("openSummary"):a("nextCase"))}</a>`;let de;u?de=`${H(!A)}${U("btn--ghost")}${Xe(A)}`:de=A?`${H(!1)}${U("btn--primary")}`:`${H(!0)}${U("btn--ghost")}`,f.innerHTML=`<div class="result">
        <button class="navbtn navbtn--prev" aria-label="${n(a("prev"))}">${pe}</button>
        <article class="result__card panel ${A?"is-best":"is-bad"}">
          <div class="result__top">
            ${j?`<img class="result__thumb" src="${P(h,j.image)}" alt=""/>`:""}
            <div>
              <p class="verdict"><span class="verdict__icon" aria-hidden="true">${A?"✔":"↺"}</span>${n(X)}</p>
              <p class="result__chosen"><span>${n(a("youChose"))}:</span> ${_(S.label)}</p>
            </div>
          </div>
          <h2 class="result__why">${n(a("why"))}</h2>
          ${$t(S.explanation)}
          ${A&&l.takeaway?`<div class="takeaway"><strong>💡 ${n(a("takeaway"))}</strong><p>${_(l.takeaway)}</p></div>`:""}
          ${A?`<p class="result__honest">${n(a("notMagic"))}</p>`:""}
          ${A&&v?`<p class="result__done">🎉 ${n(a("allDone"))}</p>`:""}
          <div class="result__actions">${de}</div>
        </article>
      </div>`;const ue=f.querySelector('[data-act="retry"]');ue==null||ue.addEventListener("click",()=>{s.phase="choice",Y(-1)})}(b=f.querySelector(".navbtn--prev"))==null||b.addEventListener("click",S=>{S.stopPropagation(),ie()}),(E=f.querySelector(".navbtn--next"))==null||E.addEventListener("click",S=>{S.stopPropagation(),Z()}),(K=f.querySelector(".filmrow__frame"))==null||K.addEventListener("click",()=>{if(d){d=!1;return}Z()})}function z(){return s.phase==="story"?k[s.i]:s.phase==="outcome"?s.option.frames[s.j]:null}function ae(){s.b=0;const i=z();s.jump=!!(i&&q(i.timeJump))}function ve(){return!(s.phase==="story"&&s.i===0)&&s.phase!=="note"}function ke(){k.length?(s.phase="story",s.i=0,ae()):s.phase="choice"}function we(i){const b=M.options.find(E=>E.id===i);b&&(b.frames=b.frames||[],s.option=b,Ze(o.id,c,l.id,b.id,!!b.best)&&ht(l.id,b.id),b.frames.length?(s.phase="outcome",s.j=0,ae()):s.phase="result",Y(1))}function Z(){if(s.phase==="note"){st(),ke(),Y(1);return}if(s.jump){s.jump=!1,Y(1);return}if((s.phase==="story"||s.phase==="outcome"||s.phase==="choice")&&performance.now()<s.revealUntil){De();return}if((s.phase==="story"||s.phase==="outcome")&&s.b<C(z())-1){s.b++,B();return}if(s.phase==="story")s.i<k.length-1?(s.i++,ae()):s.phase="choice";else if(s.phase==="outcome")s.j<s.option.frames.length-1?(s.j++,ae()):s.phase="result";else return;Y(1)}function ie(){if(s.jump=!1,(s.phase==="story"||s.phase==="outcome")&&s.b>0&&C(z())){s.b--,B();return}if(s.b=99,s.phase==="story")if(s.i>0)s.i--;else return Y(-1);else if(s.phase==="choice"){if(!k.length)return;s.phase="story",s.i=k.length-1}else if(s.phase==="outcome")s.j>0?s.j--:s.phase="choice";else if(s.phase==="result")s.option.frames.length?(s.phase="outcome",s.j=s.option.frames.length-1):s.phase="choice";else return;Y(-1)}function Ee(i){if(document.querySelector("dialog[open]"))return;const b=i.target.tagName;if(i.key==="ArrowRight"||(i.key===" "||i.key==="Enter")&&b!=="BUTTON"&&b!=="A")i.preventDefault(),Z();else if(i.key==="ArrowLeft")i.preventDefault(),ie();else if(i.key==="Escape")location.hash="#"+m;else if(s.phase==="choice"&&/^[1-6]$/.test(i.key)){const E=M.options[Number(i.key)-1];E&&we(E.id)}}let ne=null,Le=null;const Ye=i=>{ne=i.clientX,Le=i.clientY,d=!1},Ke=i=>{if(ne==null)return;const b=i.clientX-ne,E=i.clientY-Le;ne=null,Math.abs(b)>60&&Math.abs(b)>Math.abs(E)*1.5&&s.phase!=="result"&&(d=!0,b<0?Z():ie())};return document.addEventListener("keydown",Ee),f.addEventListener("pointerdown",Ye),f.addEventListener("pointerup",Ke),Y(1),()=>{_e.disconnect(),clearTimeout(I),document.removeEventListener("keydown",Ee)}}const L=document.getElementById("app");let J=null;async function V(){J&&(J(),J=null);const e=location.hash.replace(/^#\/?/,"").split("/").filter(Boolean).map(decodeURIComponent);try{if(e.length===0)return await Et();if(e[0]==="worlds")return St();if(e[0]==="w"&&e.length===2)return await xt(e[1]);if(e[0]==="w"&&e[2]==="h"&&e.length===4)return await Te(e[1],e[3]);if(e[0]==="w"&&e[2]==="h"&&e[4]==="e"&&e.length===6)return await Te(e[1],e[3],e[5]);if(e[0]==="w"&&e[2]==="h"&&e[4]==="summary"&&e.length===5)return await Mt(e[1],e[3]);if(e[0]==="w"&&e[2]==="h"&&e[4]==="c"&&e.length===6)return await Tt(e[1],e[3],e[5]);O(a("notFound"),{notFound:!0})}catch(t){console.error(t),O(a("loadError"))}}const te=(e,t)=>`/w/${encodeURIComponent(e)}/h/${encodeURIComponent(t)}`;function xe({back:e}={}){const t=F.config.languages||[];return`
  <header class="topbar">
    ${e?`<a class="btn-icon" href="#${e}" aria-label="${n(a("back"))}">←</a>`:""}
    ${He()}
    <a class="brand" href="#/">
      <span class="brand__mark" aria-hidden="true"></span>
      <span class="brand__name">${_(F.config.site.title)}</span>
    </a>
    <nav class="topbar__nav">
      ${ye()}
      <button class="link-btn" data-modal="about">${n(a("about"))}</button>
      <button class="link-btn link-btn--help" data-modal="help">${n(a("help"))}</button>
      ${t.length>1?`<select class="lang" aria-label="${n(a("language"))}">${t.map(o=>`<option value="${o}" ${o===F.lang?"selected":""}>${o.toUpperCase()}</option>`).join("")}</select>`:""}
    </nav>
  </header>`}const Pe=e=>`tel:${n(q(e).replace(/[^\d+]/g,""))}`;function gt(){const e=F.config.site.help;return e?`<aside class="helpbox">
    <strong>${_(e.title)}</strong>
    <p>${_(e.text)}</p>
    ${e.phone?`<div class="helpbox__call">
            <a class="helpbox__phone" href="${Pe(e.phone)}">📞 ${_(e.phone)}</a>
            ${e.hours?`<span class="helpbox__hours">${_(e.hours)}</span>`:""}
            ${e.chatUrl?`<a class="helpbox__chat" href="${n(q(e.chatUrl))}" target="_blank" rel="noopener">${n(a("helpChat"))}</a>`:""}
          </div>`:""}
  </aside>`:""}function _t(){const e=F.config.site.parent;if(!(e!=null&&e.name))return"";const t=_(e.name);return`<p class="footer__parent">${n(a("parentProject"))} ${e.url?`<a href="${n(q(e.url))}" target="_blank" rel="noopener">${t}</a>`:t}</p>`}function G(e,t={}){L.className=t.stage?"page page--stage":"page",L.innerHTML=t.stage?`${xe(t)}<main class="main main--stage">${e}</main>`:`${xe(t)}<main class="main">${e}</main><footer class="footer">${gt()}<button class="link-btn footer__about" data-modal="about">${n(a("about"))}</button>${_t()}</footer>`,vt(),window.scrollTo(0,0)}function vt(){L.querySelectorAll("[data-modal]").forEach(t=>t.addEventListener("click",()=>Re(t.dataset.modal))),ge(L,V),Fe(L);const e=L.querySelector(".lang");e&&e.addEventListener("change",async()=>{await Ge(e.value),V()})}function Re(e){var m,u;const t=F.config.site,o=e==="help"?t.help:t.about;if(!o)return;const c=document.createElement("dialog");c.className=`modal modal--${e}`;const l=e==="about"&&((m=F.config.analytics)!=null&&m.metrikaId)&&t.about.statsNote?`<p class="modal__note">${_(t.about.statsNote)}</p>`:"",p=e==="about"?`<div class="modal__reset"><button class="btn btn--small" data-act="reset">${n(a("resetProgress"))}</button><span class="modal__resetdone" hidden>${n(a("resetDone"))}</span></div>`:"";c.innerHTML=`<div class="modal__panel">
    <h2>${_(o.title)}</h2>
    <p>${_(o.text)}</p>
    ${o.phone?`<p class="modal__call"><a class="helpbox__phone" href="${Pe(o.phone)}">📞 ${_(o.phone)}</a>
            ${o.hours?`<span class="modal__hours">${_(o.hours)}</span>`:""}</p>
           ${o.chatUrl?`<p><a href="${n(q(o.chatUrl))}" target="_blank" rel="noopener">${n(a("helpChat"))}</a></p>`:""}`:""}
    ${l}
    ${e==="about"?`<div class="modal__theme">${ye()}</div>`:""}
    ${p}
    <button class="modal__close" value="close">${n(a("close"))}</button>
  </div>`,document.body.appendChild(c),c.querySelector(".modal__close").addEventListener("click",()=>c.close()),ge(c,()=>{c.close(),V()}),(u=c.querySelector('[data-act="reset"]'))==null||u.addEventListener("click",v=>{et(),v.currentTarget.disabled=!0,c.querySelector(".modal__resetdone").hidden=!1}),c.addEventListener("close",()=>{c.remove(),e==="about"&&c.querySelector(".modal__resetdone:not([hidden])")&&!L.classList.contains("player-root")&&V()}),c.addEventListener("click",v=>{v.target===c&&c.close()}),c.showModal()}function O(e,{notFound:t=!1}={}){const o=t&&F.config.site.notFoundImage?`<img class="message__img" src="${P("",q(F.config.site.notFoundImage))}" alt=""/>`:"";G(`<section class="section section--message">${o}<p class="message">${n(e)}</p><a class="btn btn--primary" href="#/">${n(a("home"))}</a></section>`)}async function kt(){const e=oe().filter(c=>c.status==="open");if(e.length!==1)return"/worlds";const t=await W(e[0].id),o=((t==null?void 0:t.heroes)||[]).filter(c=>c.playable);return o.length===1?te(t.id,o[0].character):`/w/${encodeURIComponent(t.id)}`}const wt=e=>{const t=e%10,o=e%100;return a(t===1&&o!==11?"story1":t>=2&&t<=4&&(o<12||o>14)?"story2":"story5")};async function Et(){const e=oe().find(d=>d.status==="open"),t=e&&await W(e.id);if(!t)return O(a("loadError"));const o=t.heroes.filter(d=>d.issue),c=await Promise.all(o.map(async d=>{if(!d.playable)return null;const y=(await re(t,await ce(t,d.character))).map(f=>f.id);return{total:y.length,done:y.filter(f=>D(t.id,d.character,f).done).length}})),l=n(q(F.config.site.title)),p=o.map((d,y)=>{var w;const f=t.characters[d.character]||{},N=y+1,T=d.playable&&((w=c[y])==null?void 0:w.total)>0,r=c[y],$=T?r.done?a("progress",{done:r.done,total:r.total}):a("issueStories",{world:q(t.title),count:`${r.total} ${wt(r.total)}`}):a("issueDrawing");return{n:N,open:T,hook:q(d.tagline),href:"#"+te(t.id,d.character),html:`<button type="button" class="cv ${T?"":"cv--soon"}" data-i="${y}" aria-label="${n(a("issueNo",{n:N}))}: ${n(q(f.name))}">
        <span class="cv__mast">${l}</span>
        <span class="cv__meta"><span>${n(a("issueNo",{n:N}))}</span><span>${n(a("issueFree"))}</span></span>
        <span class="cv__art"><img src="${P(t.folder,d.issue.cover)}" alt="" ${y>2?'loading="lazy"':""}/>
          ${d.issue.quote?`<span class="cv__bb">${_(d.issue.quote)}</span>`:""}
          ${T?`<span class="cv__star">${n(a("issueNew")).replace(" ","<br>")}</span>`:`<span class="cv__stamp">${n(a("soon"))}</span>`}</span>
        <span class="cv__name">${_(f.name)}</span>
        <span class="cv__sub"><span>${n($)}</span></span>
      </button>`}});G(`<section class="issues">
      <div class="rack">
        ${p.map(d=>d.html).join("")}
        <button class="rack__arr rack__arr--prev" type="button" aria-label="${n(a("prevIssue"))}">‹</button>
        <button class="rack__arr rack__arr--next" type="button" aria-label="${n(a("nextIssue"))}">›</button>
      </div>
      <div class="issues__under">
        <p class="issues__hook"></p>
        <a class="issues__go" href="#"></a>
        <button class="issues__about" type="button" data-modal="about">${n(a("about"))}</button>
      </div>
    </section>`,{stage:!0});const m=[...L.querySelectorAll(".cv")],u=L.querySelector(".issues__go"),v=L.querySelector(".issues__hook");let g=Math.max(0,p.findIndex(d=>d.open));const h=()=>{m.forEach((y,f)=>{const N=f-g,T=Math.abs(N),r=Math.sign(N),[$,w,C]=[["0px",1,0],["calc(var(--h) * .58)",.8,4],["calc(var(--h) * 1.02)",.64,8]][Math.min(T,2)];y.style.setProperty("--x",T?`calc(${r} * ${$})`:"0px"),y.style.setProperty("--s",w),y.style.setProperty("--rot",`${r*C}deg`),y.style.zIndex=10-T,y.style.opacity=T>2?0:1,y.style.pointerEvents=T>2?"none":"",y.tabIndex=T?-1:0});const d=p[g];v.textContent=d.hook,u.textContent=a(d.open?"issueRead":"issueSoon",{n:d.n}),u.classList.toggle("is-soon",!d.open),u.setAttribute("href",d.open?d.href:"#/"),u.toggleAttribute("aria-disabled",!d.open)},x=d=>{g=(g+d+p.length)%p.length,h()};m.forEach((d,y)=>d.addEventListener("click",()=>{if(y!==g)return g=y,h();p[y].open&&(location.hash=p[y].href)})),L.querySelector(".rack__arr--prev").addEventListener("click",()=>x(-1)),L.querySelector(".rack__arr--next").addEventListener("click",()=>x(1));const k=d=>{document.querySelector("dialog[open], .noise:not(.is-gone)")||(d.key==="ArrowLeft"&&x(-1),d.key==="ArrowRight"&&x(1))};document.addEventListener("keydown",k);let M=null;const s=L.querySelector(".rack");s.addEventListener("pointerdown",d=>M=d.clientX),s.addEventListener("pointerup",d=>{M!=null&&Math.abs(d.clientX-M)>50&&x(d.clientX<M?1:-1),M=null}),h();const I=Lt();J=()=>{document.removeEventListener("keydown",k),I()}}const Me="tno-noise-seen";function Lt(){var d,y;const e=F.config.site,t=(e.noise||[]).map(q);let o=!1;try{o=sessionStorage.getItem(Me)==="1"}catch{}if(new URLSearchParams(location.search).has("intro")&&(o=!1),!t.length||o)return()=>{};const c=document.createElement("div");c.className=matchMedia("(prefers-reduced-motion: reduce)").matches?"noise noise--calm":"noise",c.innerHTML=`<div class="noise__calm"><div><b>${_(((d=e.calm)==null?void 0:d.title)||e.title)}</b><span>${_(((y=e.calm)==null?void 0:y.text)||"")}</span></div></div>
    <button class="noise__skip" type="button">${n(a("skip"))}</button>`,document.body.appendChild(c),document.body.classList.add("noise-on");const l=[],p=(f,N)=>l.push(setTimeout(f,N)),m=matchMedia("(orientation: portrait) and (max-width: 600px)");let u=!1,v=!1;const g=()=>{if(!v){v=!0,l.forEach(clearTimeout),m.removeEventListener("change",I),document.removeEventListener("keydown",h);try{sessionStorage.setItem(Me,"1")}catch{}c.classList.add("is-gone"),document.body.classList.remove("noise-on"),setTimeout(()=>c.remove(),900)}},h=f=>f.key==="Escape"&&g();document.addEventListener("keydown",h),c.querySelector(".noise__skip").addEventListener("click",g);let x=7;const k=()=>(x=x*16807%2147483647)/2147483647,M=()=>{const f=t.map(r=>[k(),r]).sort((r,$)=>r[0]-$[0]).map(r=>r[1]),T=[...t.map(r=>[r,!1]),...f.map(r=>[r,!0])].map(([r,$],w)=>{const C=document.createElement("div");C.className="noise__b",C.textContent=r;const R=(!$&&k()<.3?30+k()*22:$?12+k()*10:16+k()*14)/7.2;return C.style.cssText=`left:${8+k()*84}%;top:${10+k()*80}%;--r:${(k()-.5)*16}deg;--fs:${R}vh;--tl:${15+k()*55}%`,c.insertBefore(C,c.firstChild),C});T.forEach((r,$)=>p(()=>{r.classList.add("is-on"),T.slice(0,Math.max(0,$-10)).forEach(w=>w.classList.add("is-dim"))},300+Math.round(4600*Math.pow($/T.length,.7)))),T.forEach((r,$)=>p(()=>r.classList.add("is-off"),5300+$*12)),p(()=>c.querySelector(".noise__calm").classList.add("is-on"),6900),p(g,9200)},s=m.matches;function I(){m.matches||u||(u=!0,setTimeout(()=>!v&&M(),s?2e3:0))}return m.addEventListener("change",I),I(),g}function St(){const e=oe().map(t=>{const o=t.status==="open";return`<li>
        <a class="card panel ${o?"":"is-locked"}" ${o?`href="#/w/${encodeURIComponent(t.id)}"`:'aria-disabled="true"'} data-world="${n(t.id)}">
          <div class="card__img"><img src="${P("",t.cover||(t.folder?t.folder+"/cover.svg":""))}" alt="" loading="lazy"/>${o?"":`<span class="lock">🔒 ${n(a("soon"))}</span>`}</div>
          <div class="card__body">
            <h3 class="card__title" data-title></h3>
            <p data-desc></p>
          </div>
        </a>
      </li>`}).join("");G(`<section class="section">
      <h1 class="section__title">${n(a("chooseWorld"))}</h1>
      <p class="section__hint">${n(a("chooseWorldHint"))}</p>
      <ul class="grid grid--worlds">${e}</ul>
    </section>`,{back:"/"});for(const t of oe()){const o=L.querySelector(`[data-world="${CSS.escape(t.id)}"]`),c=(l,p)=>{o.querySelector("[data-title]").textContent=q(l),o.querySelector("[data-desc]").textContent=q(p)};t.status==="open"?W(t.id).then(l=>l&&c(t.title||l.title,t.description||l.description)):c(t.title,t.description)}L.querySelectorAll(".is-locked").forEach(t=>t.addEventListener("click",o=>o.preventDefault()))}async function xt(e){const t=await W(e);if(!t)return O(a("notFound"));const o=await Promise.all(t.heroes.map(async l=>l.playable?re(t,await ce(t,l.character)):[])),c=t.heroes.map((l,p)=>{const m=t.characters[l.character]||{},u=`#/w/${encodeURIComponent(e)}/h/${encodeURIComponent(l.character)}`,v=o[p].map(x=>x.id),g=v.length,h=v.filter(x=>D(e,l.character,x).done).length;return`<li>
        <a class="hero panel ${l.playable?"":"is-locked"}" ${l.playable?`href="${u}"`:'aria-disabled="true"'} style="--c:${n(m.color||"#888")}">
          <div class="hero__portrait">${m.portrait?`<img src="${P(t.folder,m.portrait)}" alt="" loading="lazy"/>`:""}
            ${l.playable?"":`<span class="lock">🔒 ${n(a("soon"))}</span>`}</div>
          <div class="hero__body">
            <h3 class="hero__name">${_(m.name)}</h3>
            <p class="hero__role">${_(m.role)}</p>
            <p class="hero__tag">${_(l.tagline)}</p>
            ${l.playable?`<span class="btn btn--primary btn--small btn--arrow">${n(a("play"))}</span>${g?`<span class="hero__progress">${n(a("progress",{done:h,total:g}))}</span>`:""}`:`<span class="hero__soon">${n(a("locked"))}</span>`}
          </div>
        </a>
      </li>`}).join("");G(`<section class="section">
      <p class="eyebrow">${_(t.title)}</p>
      <h1 class="section__title">${n(a("chooseHero"))}</h1>
      <p class="section__hint">${n(a("chooseHeroHint"))}</p>
      <ul class="grid grid--heroes">${c}</ul>
    </section>`,{back:"/worlds"}),L.querySelectorAll(".is-locked").forEach(l=>l.addEventListener("click",p=>p.preventDefault()))}async function Ue(e,t){const o=await W(e),c=o==null?void 0:o.heroes.find(p=>p.character===t);if(!c||!c.playable)return null;const l=(await re(o,await ce(o,t))).map(p=>({...p.data,id:p.id}));return{uni:o,hero:c,c:o.characters[t]||{},cases:l}}async function Te(e,t,o){const c=await Ue(e,t);if(!c)return O(a("notFound"),{notFound:!0});const{uni:l,hero:p,c:m,cases:u}=c,v=te(e,t);if(!u.length)return O(a("noCases"));const g=[...u.map((r,$)=>({kind:"case",cs:r,n:$+1})),{kind:"summary"}];let h;o==="summary"?h=g.length-1:o?h=Math.max(0,u.findIndex(r=>r.id===o)):(h=u.findIndex(r=>!D(e,t,r.id).done),h<0&&(h=g.length-1));const x=await kt()===v?"/":`/w/${encodeURIComponent(e)}`,k=n(m.color||"#888"),M=r=>{var $,w;return r.kind==="case"?P(l.folder,r.cs.cover||((w=($=r.cs.frames)==null?void 0:$[0])==null?void 0:w.image)):m.portrait?P(l.folder,m.portrait):""},s=r=>r.cs.thumb?P(l.folder,r.cs.thumb):M(r);G(`<section class="stage2" style="--c:${k}" aria-label="${n(a("cases"))}">
      <div class="stage2__slide" aria-live="polite"></div>
      <button class="stage2__turn stage2__turn--prev" data-go="-1" aria-label="${n(a("prev"))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
      <button class="stage2__turn stage2__turn--next" data-go="1" aria-label="${n(a("next"))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
      <nav class="stage2__strip" aria-label="${n(a("cases"))}">
        <ol>${g.map((r,$)=>{const w=r.kind==="case"?D(e,t,r.cs.id):null,C=r.kind==="case"?q(r.cs.title):a("summary"),B=w!=null&&w.best?" ★":w!=null&&w.done?" ✓":"",R=r.kind==="case"?`${a("caseNumber",{n:r.n})}: ${C}`:C;return`<li><button class="mini2 ${r.kind==="summary"?"mini2--end":""}" data-n="${$}" aria-label="${n(R)}">
            ${r.kind==="case"?`<img src="${s(r)}" alt="" loading="lazy"/>`:""}
            <span>${r.kind==="case"?`<b>${r.n}</b>`:""}<i>${n(C)}</i>${B}</span></button></li>`}).join("")}</ol></nav>
    </section>`,{back:x,stage:!0});const I=L.querySelector(".stage2__slide");m.portrait&&`${P(l.folder,m.portrait)}`,`${_(m.name)}`;const d=r=>{if(r.kind==="summary"){const B=u.filter(R=>D(e,t,R.id).best).length;return`<article class="slide2 slide2--summary">
        ${m.portrait?`<img class="slide2__art" src="${P(l.folder,m.portrait)}" alt=""/>`:""}
        <div class="cap2">
          <h1 class="cap2__title">${n(a("summaryTitle",{name:q(m.name)}))}</h1>
          <p class="cap2__sum">${n(a("summaryFound",{done:B,total:u.length}))}</p>
          <div class="cap2__meta"><a class="btn btn--primary btn--big btn--arrow" href="#${v}/summary">${n(a("openSummary"))}</a></div>
        </div>
      </article>`}const $=r.cs,w=D(e,t,$.id),C=w.best?`<span class="badge badge--best">★ ${n(a("completedBest"))}</span>`:w.done?`<span class="badge">${n(a("completed"))}</span>`:"";return`<article class="slide2">
      <img class="slide2__art" src="${M(r)}" alt=""/>
      <div class="cap2">
        <h1 class="cap2__title">${_($.title)}</h1>
        <p class="cap2__sum">${_($.summary)}</p>
        <div class="cap2__meta"><a class="btn btn--primary btn--big btn--arrow" href="#${v}/c/${encodeURIComponent($.id)}">${n(w.done?a("replay"):a("play"))}</a>${C}</div>
      </div>
    </article>`},y=(r,$=0)=>{h=Math.min(Math.max(r,0),g.length-1);const w=g[h];I.innerHTML=d(w),I.style.setProperty("--dir",$),I.firstElementChild.classList.toggle("is-moving",$!==0),L.querySelectorAll(".mini2").forEach(B=>B.setAttribute("aria-current",String(Number(B.dataset.n)===h))),L.querySelector(".stage2__turn--prev").disabled=h===0,L.querySelector(".stage2__turn--next").disabled=h===g.length-1;const C=w.kind==="summary"?"summary":w.cs.id;history.replaceState(null,"",`#${v}/e/${encodeURIComponent(C)}`)};L.querySelectorAll("[data-go]").forEach(r=>r.addEventListener("click",()=>y(h+Number(r.dataset.go),Number(r.dataset.go)))),L.querySelectorAll(".mini2").forEach(r=>r.addEventListener("click",()=>y(Number(r.dataset.n),Math.sign(Number(r.dataset.n)-h))));let f=null,N=null;I.addEventListener("pointerdown",r=>{f=r.clientX,N=r.clientY}),I.addEventListener("pointerup",r=>{if(f==null)return;const $=r.clientX-f,w=r.clientY-N;f=null,Math.abs($)>60&&Math.abs($)>Math.abs(w)*1.5&&y(h+($<0?1:-1),$<0?1:-1)});const T=r=>{document.querySelector("dialog[open]")||/INPUT|SELECT|TEXTAREA/.test(r.target.tagName)||(r.key==="ArrowRight"?y(h+1,1):r.key==="ArrowLeft"&&y(h-1,-1))};document.addEventListener("keydown",T),J=()=>document.removeEventListener("keydown",T),y(h)}async function Mt(e,t){const o=await Ue(e,t);if(!o)return O(a("notFound"),{notFound:!0});const{uni:c,c:l,cases:p}=o,m=te(e,t);let u=0;const v=p.map((h,x)=>{var y,f;const k=D(e,t,h.id);k.best&&u++;const M=k.first||k.tried[0],s=(f=(y=h.choice)==null?void 0:y.options)==null?void 0:f.find(N=>N.id===M),I=`#${m}/c/${encodeURIComponent(h.id)}`,d=k.best?`<span class="badge badge--best">★ ${n(a("completedBest"))}</span>`:k.done?`<a class="btn btn--small" href="${I}">↺ ${n(a("tryAgain"))}</a>`:`<a class="btn btn--small btn--primary btn--arrow" href="${I}">${n(a("play"))}</a>`;return`<li class="summary__row panel">
        <span class="summary__num">${x+1}</span>
        <div class="summary__text">
          <strong>${_(h.title)}</strong>
          <span>${s?`${n(a("firstChoice"))}: ${_(s.label)}`:n(a("notStarted"))}</span>
        </div>
        ${d}
      </li>`}).join(""),g=p.filter(h=>D(e,t,h.id).best&&h.takeaway).map(h=>`<li class="strategy panel"><strong>${_(h.title)}</strong><p>${_(h.takeaway)}</p></li>`).join("");G(`<section class="section summary">
      <p class="eyebrow">${n(a("summary"))} · ${_(c.title)}</p>
      <h1 class="section__title">${n(a("summaryTitle",{name:q(l.name)}))}</h1>
      <p class="section__hint">${n(a("summaryFound",{done:u,total:p.length}))}</p>
      <ol class="summary__list">${v}</ol>
      <h2 class="section__sub">${n(a("strategies"))}</h2>
      ${g?`<ul class="grid strategies">${g}</ul>`:`<p class="section__hint">${n(a("strategiesEmpty"))}</p>`}
      <p class="summary__honest">${n(a("notMagic"))}</p>
    </section>`,{back:`${m}/e/summary`})}async function Tt(e,t,o){var h;const c=await W(e),l=c==null?void 0:c.heroes.find(x=>x.character===t);if(!l||!l.playable)return O(a("notFound"),{notFound:!0});const p=await re(c,await ce(c,t)),m=p.findIndex(x=>x.id===o);if(m<0)return O(a("notFound"),{notFound:!0});const u={...p[m].data,id:o},v=(h=p[m+1])==null?void 0:h.id,g=te(e,t);L.className="player-root",J=yt(L,{universe:c,heroId:t,caseData:u,caseNumber:m+1,casesPath:`${g}/e/${encodeURIComponent(o)}`,nextPath:v?`${g}/c/${encodeURIComponent(v)}`:`${g}/summary`,isLast:!v,openModal:Re})}function qt(){const e=document.createElement("div");e.className="rotate2",e.setAttribute("role","dialog"),e.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <rect x="38" y="14" width="44" height="78" rx="7" stroke-width="5" transform="rotate(-8 60 53)"/>
      <rect class="rotate2__new" x="22" y="70" width="78" height="40" rx="7" stroke-width="5"/>
      <path d="M96 22 q16 18 6 40" stroke-width="5"/><path d="M93 56 l9 7 6-10" stroke-width="5"/>
    </svg>
    <h2>${n(a("rotateTitle"))}</h2>
    <p>${n(a("rotateText"))}</p>`,document.body.appendChild(e)}(async()=>{try{await We()}catch(e){console.error(e),L.innerHTML='<p class="message">Не удалось загрузить материалы. Обновите страницу.</p>';return}nt(),qt(),mt(F.config),document.title=`${q(F.config.site.title)} — ${q(F.config.site.subtitle)}`,window.addEventListener("hashchange",V),V()})();
