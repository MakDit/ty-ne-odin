import{s as R,e as n,d as a,t as _,f as De,j as M,h as B,g as Oe,i as Ye,a as Ke,u as oe,b as V,k as re,m as ce,n as Xe}from"./comic-CLmDDaeL.js";const fe="trainer-progress-v1",be="trainer-intro-seen";function qe(){try{return JSON.parse(localStorage.getItem(fe))||{}}catch{return{}}}function ze(e){try{localStorage.setItem(fe,JSON.stringify(e))}catch{}}const Me=(e,t,o)=>`${e}/${t}/${o}`;function D(e,t,o){return qe()[Me(e,t,o)]||{tried:[],best:!1}}function Je(e,t,o,c,i){const p=qe(),m=Me(e,t,o),u=p[m]||{tried:[],best:!1},v=!u.first&&u.tried.length===0;return u.first||(u.first=u.tried[0]||c),u.tried.includes(c)||u.tried.push(c),i&&(u.best=!0),u.done=!0,p[m]=u,ze(p),v}function We(){try{localStorage.removeItem(fe),localStorage.removeItem(be)}catch{}}function Ve(){try{return localStorage.getItem(be)==="1"}catch{return!0}}function Ge(){try{localStorage.setItem(be,"1")}catch{}}const Ie="trainer-theme",me=["brand","ink"];function Qe(){try{return localStorage.getItem(Ie)}catch{return null}}function Ce(){return document.documentElement.dataset.theme||"brand"}function Ze(){var c,i;const e=Qe(),t=(i=(c=R.config)==null?void 0:c.site)==null?void 0:i.defaultTheme,o=me.includes(e)?e:me.includes(t)?t:"brand";document.documentElement.dataset.theme=o}function et(e){if(me.includes(e)){document.documentElement.dataset.theme=e;try{localStorage.setItem(Ie,e)}catch{}}}function tt(){et(Ce()==="ink"?"brand":"ink")}function $e(e=""){const t=Ce()==="ink"?"themeBrand":"themeInk";return`<button class="theme-btn ${e}" data-theme-toggle title="${n(a("themeHint"))}">
    <span class="theme-btn__swatch" aria-hidden="true"></span>${n(a(t))}</button>`}function ye(e,t){e.querySelectorAll("[data-theme-toggle]").forEach(o=>o.addEventListener("click",()=>{tt(),t==null||t()}))}let he=null;function st(e){var o;const t=Number((o=e==null?void 0:e.analytics)==null?void 0:o.metrikaId);t&&(he=t,(function(c,i,p,m,u,v,g){c[u]=c[u]||function(){(c[u].a=c[u].a||[]).push(arguments)},c[u].l=1*new Date,v=i.createElement(p),g=i.getElementsByTagName(p)[0],v.async=1,v.src=m,g.parentNode.insertBefore(v,g)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym"),window.ym(t,"init",{trackHash:!0,clickmap:!1,webvisor:!1,trackLinks:!0,accurateTrackBounce:!0}))}function at(e,t){!he||typeof window.ym!="function"||window.ym(he,"params",{choice:{[e]:t}})}const nt=["А","Б","В","Г","Д","Е"],Ne=e=>`<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><path d="${e}" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,pe=Ne("M15 5l-7 7 7 7"),ot=Ne("M9 5l7 7-7 7"),Le="trainer-rotate-ok";function rt(e){return Array.isArray(e)?`<ul class="result__points">${e.map(t=>`<li>${_(t)}</li>`).join("")}</ul>`:`<p class="result__text">${_(e)}</p>`}function ct(e,t){const{universe:o,heroId:c,caseData:i,caseNumber:p,casesPath:m,nextPath:u,isLast:v,openModal:g}=t,h=o.folder,x=o.characters||{},k=i.frames||[],T=i.choice,s={phase:"note",i:0,option:null,j:0,jump:!1,revealUntil:0,b:0};let I=null;Ve()&&ve();let d=!1;e.innerHTML=`
  <div class="player ${sessionStorage.getItem(Le)?"rotate-ok":""}">
    <header class="player__bar">
      <a class="btn-icon" href="#${m}" aria-label="${n(a("toCases"))}">←</a>
      <div class="player__title"><span class="eyebrow">${n(a("caseNumber",{n:p}))}</span><strong>${_(i.title)}</strong></div>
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
  </div>`;const y=e.querySelector(".player"),f=e.querySelector(".player__stage"),N=e.querySelector(".dots");e.querySelector("[data-modal]").addEventListener("click",()=>g("help"));const q=e.querySelector(".player__theme"),r=()=>{q.innerHTML=$e("theme-btn--player"),ye(q,r)};r(),e.querySelector(".rotate-hint .btn").addEventListener("click",()=>{sessionStorage.setItem(Le,"1"),y.classList.add("rotate-ok")});const $=(l,b)=>{var E;return Oe(l,{chars:x,src:B(h,l.image),tag:b,camera:!!((E=l.shots)!=null&&E.length)&&b!==a("keyMoment")})};function w(l){var b;return(b=l==null?void 0:l.shots)!=null&&b.length?[{wide:!0,start:!0},...l.shots,{wide:!0}]:[]}const C=l=>w(l).length;function U(l=!1){const b=z(),E=f.querySelector(".frame--cam"),K=w(b);if(!E||!K.length)return;s.b=Math.min(s.b,K.length-1),E.classList.add("revealed");const L=K[s.b],A=E.querySelector(".cam");l&&(A.style.transition="none",requestAnimationFrame(()=>requestAnimationFrame(()=>A.style.transition=""))),A.style.transform=Ye(L.wide?null:L);let X=-1;K.slice(0,s.b+1).forEach(H=>H.line!=null&&(X=Math.max(X,H.line)));const j=L.wide&&!L.start;E.querySelectorAll(".cam > .bubble").forEach((H,F)=>{H.classList.toggle("is-hidden",!j&&F>X),H.classList.toggle("is-dim",!j&&L.line!=null&&F<L.line)})}const P=()=>De(f),ge=new ResizeObserver(()=>P());ge.observe(f);function ie(){const l=f.querySelector(".frame");if(!l)return;const b=l.querySelectorAll(".bubble, .caption").length;s.revealUntil=l.classList.contains("frame--cam")?0:performance.now()+450+b*650,requestAnimationFrame(()=>P());const E=l.querySelector("img");E&&!E.complete&&E.addEventListener("load",()=>P(),{once:!0})}function Re(){const l=f.querySelector(".frame");l&&l.classList.add("revealed"),s.revealUntil=0}function Q(l){for(const b of l)b!=null&&b.image&&(new Image().src=B(h,b.image))}function Ue(){const l=[];k.forEach((b,E)=>l.push({kind:"frame",on:s.phase==="story"&&s.i===E,past:s.phase!=="note"&&(s.phase!=="story"||E<s.i)})),l.push({kind:"key",on:s.phase==="choice",past:s.phase==="outcome"||s.phase==="result"}),s.option?(s.option.frames.forEach((b,E)=>l.push({kind:"frame",on:s.phase==="outcome"&&s.j===E,past:s.phase==="result"||s.phase==="outcome"&&E<s.j})),l.push({kind:"end",on:s.phase==="result",past:!1})):l.push({kind:"end",on:!1,past:!1}),N.innerHTML=l.map(b=>`<li class="dot dot--${b.kind} ${b.on?"is-on":""} ${b.past?"is-past":""}"></li>`).join("")}function se(l,{prev:b=!0,next:E=!0}={}){return`<div class="filmrow">
      <button class="navbtn navbtn--prev" ${b?"":"disabled"} aria-label="${n(a("prev"))}">${pe}</button>
      <div class="filmrow__frame">${l}</div>
      <button class="navbtn navbtn--next" ${E?"":"disabled"} aria-label="${n(a("next"))}">${ot}</button>
    </div>`}function Y(l=1){var b,E,K;if(Ue(),f.dataset.phase=s.phase,f.style.setProperty("--dir",l),clearTimeout(I),s.phase==="note")f.innerHTML=se(`<div class="blackcard blackcard--note"><p>${n(a("firstNote"))}</p><span class="blackcard__hint">${n(a("tapToStart"))}</span></div>`,{prev:!1}),Q(k.slice(0,2));else if(s.jump&&(s.phase==="story"||s.phase==="outcome")){const L=z();f.innerHTML=se(`<div class="blackcard blackcard--jump"><p>${_(L.timeJump)}</p></div>`,{prev:_e()}),Q([L]),I=setTimeout(()=>{s.jump&&z()===L&&Z()},1700)}else if(s.phase==="story")f.innerHTML=se($(k[s.i]),{prev:_e()}),Q([k[s.i+1]||T.frame]),ie(),U(!0);else if(s.phase==="choice"){const L=D(o.id,c,i.id),A=T.prompt?M(T.prompt):a("defaultPrompt"),X=T.options.map((j,H)=>{const F=L.tried.includes(j.id);return`<li><button class="option ${F?j.best?"is-tried-best":"is-tried":""}" data-opt="${n(j.id)}" style="--k:${H}">
            <span class="option__letter">${nt[H]}</span>
            <span class="option__label">${_(j.label)}</span>
            ${F?`<span class="option__mark" title="${n(a("tried"))}">${j.best?"★":"✓"}</span>`:""}
          </button></li>`}).join("");f.innerHTML=`<div class="choice">
        <button class="navbtn navbtn--prev" ${k.length?"":"disabled"} aria-label="${n(a("prev"))}">${pe}</button>
        <div class="choice__frame">${$(T.frame,a("keyMoment"))}</div>
        <div class="choice__panel panel">
          <h2 class="choice__prompt">${n(A)}</h2>
          <ol class="options" data-count="${T.options.length}">${X}</ol>
        </div>
      </div>`,f.querySelectorAll(".option").forEach(j=>j.addEventListener("click",()=>ke(j.dataset.opt))),Q(T.options.map(j=>{var H;return(H=j.frames)==null?void 0:H[0]})),ie()}else if(s.phase==="outcome")f.innerHTML=se($(s.option.frames[s.j],a("whatNext"))),Q([s.option.frames[s.j+1]]),ie(),U(!0);else if(s.phase==="result"){const L=s.option,A=!!L.best,X=L.verdict?M(L.verdict):A?a("verdictBest"):a("verdictNotBest"),j=L.frames[L.frames.length-1],H=ee=>`<button class="btn${ee?" btn--primary":""}" data-act="retry">↺ ${n(a("tryAgain"))}</button>`,F=ee=>`<a class="btn ${ee}" href="#${m}">${n(a("toCases"))}</a>`,Fe=ee=>`<a class="btn${ee?" btn--primary":""} btn--arrow btn--next" href="#${u}">${n(v?a("openSummary"):a("nextCase"))}</a>`;let de;u?de=`${H(!A)}${F("btn--ghost")}${Fe(A)}`:de=A?`${H(!1)}${F("btn--primary")}`:`${H(!0)}${F("btn--ghost")}`,f.innerHTML=`<div class="result">
        <button class="navbtn navbtn--prev" aria-label="${n(a("prev"))}">${pe}</button>
        <article class="result__card panel ${A?"is-best":"is-bad"}">
          <div class="result__top">
            ${j?`<img class="result__thumb" src="${B(h,j.image)}" alt=""/>`:""}
            <div>
              <p class="verdict"><span class="verdict__icon" aria-hidden="true">${A?"✔":"↺"}</span>${n(X)}</p>
              <p class="result__chosen"><span>${n(a("youChose"))}:</span> ${_(L.label)}</p>
            </div>
          </div>
          <h2 class="result__why">${n(a("why"))}</h2>
          ${rt(L.explanation)}
          ${A&&i.takeaway?`<div class="takeaway"><strong>💡 ${n(a("takeaway"))}</strong><p>${_(i.takeaway)}</p></div>`:""}
          ${A?`<p class="result__honest">${n(a("notMagic"))}</p>`:""}
          ${A&&v?`<p class="result__done">🎉 ${n(a("allDone"))}</p>`:""}
          <div class="result__actions">${de}</div>
        </article>
      </div>`;const ue=f.querySelector('[data-act="retry"]');ue==null||ue.addEventListener("click",()=>{s.phase="choice",Y(-1)})}(b=f.querySelector(".navbtn--prev"))==null||b.addEventListener("click",L=>{L.stopPropagation(),le()}),(E=f.querySelector(".navbtn--next"))==null||E.addEventListener("click",L=>{L.stopPropagation(),Z()}),(K=f.querySelector(".filmrow__frame"))==null||K.addEventListener("click",()=>{if(d){d=!1;return}Z()})}function z(){return s.phase==="story"?k[s.i]:s.phase==="outcome"?s.option.frames[s.j]:null}function ae(){s.b=0;const l=z();s.jump=!!(l&&M(l.timeJump))}function _e(){return!(s.phase==="story"&&s.i===0)&&s.phase!=="note"}function ve(){k.length?(s.phase="story",s.i=0,ae()):s.phase="choice"}function ke(l){const b=T.options.find(E=>E.id===l);b&&(b.frames=b.frames||[],s.option=b,Je(o.id,c,i.id,b.id,!!b.best)&&at(i.id,b.id),b.frames.length?(s.phase="outcome",s.j=0,ae()):s.phase="result",Y(1))}function Z(){if(s.phase==="note"){Ge(),ve(),Y(1);return}if(s.jump){s.jump=!1,Y(1);return}if((s.phase==="story"||s.phase==="outcome"||s.phase==="choice")&&performance.now()<s.revealUntil){Re();return}if((s.phase==="story"||s.phase==="outcome")&&s.b<C(z())-1){s.b++,U();return}if(s.phase==="story")s.i<k.length-1?(s.i++,ae()):s.phase="choice";else if(s.phase==="outcome")s.j<s.option.frames.length-1?(s.j++,ae()):s.phase="result";else return;Y(1)}function le(){if(s.jump=!1,(s.phase==="story"||s.phase==="outcome")&&s.b>0&&C(z())){s.b--,U();return}if(s.b=99,s.phase==="story")if(s.i>0)s.i--;else return Y(-1);else if(s.phase==="choice"){if(!k.length)return;s.phase="story",s.i=k.length-1}else if(s.phase==="outcome")s.j>0?s.j--:s.phase="choice";else if(s.phase==="result")s.option.frames.length?(s.phase="outcome",s.j=s.option.frames.length-1):s.phase="choice";else return;Y(-1)}function we(l){if(document.querySelector("dialog[open]"))return;const b=l.target.tagName;if(l.key==="ArrowRight"||(l.key===" "||l.key==="Enter")&&b!=="BUTTON"&&b!=="A")l.preventDefault(),Z();else if(l.key==="ArrowLeft")l.preventDefault(),le();else if(l.key==="Escape")location.hash="#"+m;else if(s.phase==="choice"&&/^[1-6]$/.test(l.key)){const E=T.options[Number(l.key)-1];E&&ke(E.id)}}let ne=null,Ee=null;const Be=l=>{ne=l.clientX,Ee=l.clientY,d=!1},Pe=l=>{if(ne==null)return;const b=l.clientX-ne,E=l.clientY-Ee;ne=null,Math.abs(b)>60&&Math.abs(b)>Math.abs(E)*1.5&&s.phase!=="result"&&(d=!0,b<0?Z():le())};return document.addEventListener("keydown",we),f.addEventListener("pointerdown",Be),f.addEventListener("pointerup",Pe),Y(1),()=>{ge.disconnect(),clearTimeout(I),document.removeEventListener("keydown",we)}}const S=document.getElementById("app");let J=null;async function W(){J&&(J(),J=null);const e=location.hash.replace(/^#\/?/,"").split("/").filter(Boolean).map(decodeURIComponent);try{if(e.length===0)return await mt();if(e[0]==="worlds")return ft();if(e[0]==="w"&&e.length===2)return await bt(e[1]);if(e[0]==="w"&&e[2]==="h"&&e.length===4)return await Te(e[1],e[3]);if(e[0]==="w"&&e[2]==="h"&&e[4]==="e"&&e.length===6)return await Te(e[1],e[3],e[5]);if(e[0]==="w"&&e[2]==="h"&&e[4]==="summary"&&e.length===5)return await $t(e[1],e[3]);if(e[0]==="w"&&e[2]==="h"&&e[4]==="c"&&e.length===6)return await yt(e[1],e[3],e[5]);O(a("notFound"),{notFound:!0})}catch(t){console.error(t),O(a("loadError"))}}const te=(e,t)=>`/w/${encodeURIComponent(e)}/h/${encodeURIComponent(t)}`;function Se({back:e}={}){const t=R.config.languages||[];return`
  <header class="topbar">
    ${e?`<a class="btn-icon" href="#${e}" aria-label="${n(a("back"))}">←</a>`:""}
    <a class="brand" href="#/">
      <span class="brand__mark" aria-hidden="true"></span>
      <span class="brand__name">${_(R.config.site.title)}</span>
    </a>
    <nav class="topbar__nav">
      ${$e()}
      <button class="link-btn" data-modal="about">${n(a("about"))}</button>
      <button class="link-btn link-btn--help" data-modal="help">${n(a("help"))}</button>
      ${t.length>1?`<select class="lang" aria-label="${n(a("language"))}">${t.map(o=>`<option value="${o}" ${o===R.lang?"selected":""}>${o.toUpperCase()}</option>`).join("")}</select>`:""}
    </nav>
  </header>`}const je=e=>`tel:${n(M(e).replace(/[^\d+]/g,""))}`;function it(){const e=R.config.site.help;return e?`<aside class="helpbox">
    <strong>${_(e.title)}</strong>
    <p>${_(e.text)}</p>
    ${e.phone?`<div class="helpbox__call">
            <a class="helpbox__phone" href="${je(e.phone)}">📞 ${_(e.phone)}</a>
            ${e.hours?`<span class="helpbox__hours">${_(e.hours)}</span>`:""}
            ${e.chatUrl?`<a class="helpbox__chat" href="${n(M(e.chatUrl))}" target="_blank" rel="noopener">${n(a("helpChat"))}</a>`:""}
          </div>`:""}
  </aside>`:""}function lt(){const e=R.config.site.parent;if(!(e!=null&&e.name))return"";const t=_(e.name);return`<p class="footer__parent">${n(a("parentProject"))} ${e.url?`<a href="${n(M(e.url))}" target="_blank" rel="noopener">${t}</a>`:t}</p>`}function G(e,t={}){S.className=t.stage?"page page--stage":"page",S.innerHTML=t.stage?`${Se(t)}<main class="main main--stage">${e}</main>`:`${Se(t)}<main class="main">${e}</main><footer class="footer">${it()}<button class="link-btn footer__about" data-modal="about">${n(a("about"))}</button>${lt()}</footer>`,dt(),window.scrollTo(0,0)}function dt(){S.querySelectorAll("[data-modal]").forEach(t=>t.addEventListener("click",()=>Ae(t.dataset.modal))),ye(S,W);const e=S.querySelector(".lang");e&&e.addEventListener("change",async()=>{await Xe(e.value),W()})}function Ae(e){var m,u;const t=R.config.site,o=e==="help"?t.help:t.about;if(!o)return;const c=document.createElement("dialog");c.className=`modal modal--${e}`;const i=e==="about"&&((m=R.config.analytics)!=null&&m.metrikaId)&&t.about.statsNote?`<p class="modal__note">${_(t.about.statsNote)}</p>`:"",p=e==="about"?`<div class="modal__reset"><button class="btn btn--small" data-act="reset">${n(a("resetProgress"))}</button><span class="modal__resetdone" hidden>${n(a("resetDone"))}</span></div>`:"";c.innerHTML=`<div class="modal__panel">
    <h2>${_(o.title)}</h2>
    <p>${_(o.text)}</p>
    ${o.phone?`<p class="modal__call"><a class="helpbox__phone" href="${je(o.phone)}">📞 ${_(o.phone)}</a>
            ${o.hours?`<span class="modal__hours">${_(o.hours)}</span>`:""}</p>
           ${o.chatUrl?`<p><a href="${n(M(o.chatUrl))}" target="_blank" rel="noopener">${n(a("helpChat"))}</a></p>`:""}`:""}
    ${i}
    ${e==="about"?`<div class="modal__theme">${$e()}</div>`:""}
    ${p}
    <button class="modal__close" value="close">${n(a("close"))}</button>
  </div>`,document.body.appendChild(c),c.querySelector(".modal__close").addEventListener("click",()=>c.close()),ye(c,()=>{c.close(),W()}),(u=c.querySelector('[data-act="reset"]'))==null||u.addEventListener("click",v=>{We(),v.currentTarget.disabled=!0,c.querySelector(".modal__resetdone").hidden=!1}),c.addEventListener("close",()=>{c.remove(),e==="about"&&c.querySelector(".modal__resetdone:not([hidden])")&&!S.classList.contains("player-root")&&W()}),c.addEventListener("click",v=>{v.target===c&&c.close()}),c.showModal()}function O(e,{notFound:t=!1}={}){const o=t&&R.config.site.notFoundImage?`<img class="message__img" src="${B("",M(R.config.site.notFoundImage))}" alt=""/>`:"";G(`<section class="section section--message">${o}<p class="message">${n(e)}</p><a class="btn btn--primary" href="#/">${n(a("home"))}</a></section>`)}async function ut(){const e=oe().filter(c=>c.status==="open");if(e.length!==1)return"/worlds";const t=await V(e[0].id),o=((t==null?void 0:t.heroes)||[]).filter(c=>c.playable);return o.length===1?te(t.id,o[0].character):`/w/${encodeURIComponent(t.id)}`}const pt=e=>{const t=e%10,o=e%100;return a(t===1&&o!==11?"story1":t>=2&&t<=4&&(o<12||o>14)?"story2":"story5")};async function mt(){const e=oe().find(d=>d.status==="open"),t=e&&await V(e.id);if(!t)return O(a("loadError"));const o=t.heroes.filter(d=>d.issue),c=await Promise.all(o.map(async d=>{if(!d.playable)return null;const y=(await re(t,await ce(t,d.character))).map(f=>f.id);return{total:y.length,done:y.filter(f=>D(t.id,d.character,f).done).length}})),i=n(M(R.config.site.title)),p=o.map((d,y)=>{var w;const f=t.characters[d.character]||{},N=y+1,q=d.playable&&((w=c[y])==null?void 0:w.total)>0,r=c[y],$=q?r.done?a("progress",{done:r.done,total:r.total}):a("issueStories",{world:M(t.title),count:`${r.total} ${pt(r.total)}`}):a("issueDrawing");return{n:N,open:q,hook:M(d.tagline),href:"#"+te(t.id,d.character),html:`<button type="button" class="cv ${q?"":"cv--soon"}" data-i="${y}" aria-label="${n(a("issueNo",{n:N}))}: ${n(M(f.name))}">
        <span class="cv__mast">${i}</span>
        <span class="cv__meta"><span>${n(a("issueNo",{n:N}))}</span><span>${n(a("issueFree"))}</span></span>
        <span class="cv__art"><img src="${B(t.folder,d.issue.cover)}" alt="" ${y>2?'loading="lazy"':""}/>
          ${d.issue.quote?`<span class="cv__bb">${_(d.issue.quote)}</span>`:""}
          ${q?`<span class="cv__star">${n(a("issueNew")).replace(" ","<br>")}</span>`:`<span class="cv__stamp">${n(a("soon"))}</span>`}</span>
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
    </section>`,{stage:!0});const m=[...S.querySelectorAll(".cv")],u=S.querySelector(".issues__go"),v=S.querySelector(".issues__hook");let g=Math.max(0,p.findIndex(d=>d.open));const h=()=>{m.forEach((y,f)=>{const N=f-g,q=Math.abs(N),r=Math.sign(N),[$,w,C]=[["0px",1,0],["calc(var(--h) * .58)",.8,4],["calc(var(--h) * 1.02)",.64,8]][Math.min(q,2)];y.style.setProperty("--x",q?`calc(${r} * ${$})`:"0px"),y.style.setProperty("--s",w),y.style.setProperty("--rot",`${r*C}deg`),y.style.zIndex=10-q,y.style.opacity=q>2?0:1,y.style.pointerEvents=q>2?"none":"",y.tabIndex=q?-1:0});const d=p[g];v.textContent=d.hook,u.textContent=a(d.open?"issueRead":"issueSoon",{n:d.n}),u.classList.toggle("is-soon",!d.open),u.setAttribute("href",d.open?d.href:"#/"),u.toggleAttribute("aria-disabled",!d.open)},x=d=>{g=(g+d+p.length)%p.length,h()};m.forEach((d,y)=>d.addEventListener("click",()=>{if(y!==g)return g=y,h();p[y].open&&(location.hash=p[y].href)})),S.querySelector(".rack__arr--prev").addEventListener("click",()=>x(-1)),S.querySelector(".rack__arr--next").addEventListener("click",()=>x(1));const k=d=>{document.querySelector("dialog[open], .noise:not(.is-gone)")||(d.key==="ArrowLeft"&&x(-1),d.key==="ArrowRight"&&x(1))};document.addEventListener("keydown",k);let T=null;const s=S.querySelector(".rack");s.addEventListener("pointerdown",d=>T=d.clientX),s.addEventListener("pointerup",d=>{T!=null&&Math.abs(d.clientX-T)>50&&x(d.clientX<T?1:-1),T=null}),h();const I=ht();J=()=>{document.removeEventListener("keydown",k),I()}}const xe="tno-noise-seen";function ht(){var d,y;const e=R.config.site,t=(e.noise||[]).map(M);let o=!1;try{o=sessionStorage.getItem(xe)==="1"}catch{}if(new URLSearchParams(location.search).has("intro")&&(o=!1),!t.length||o)return()=>{};const c=document.createElement("div");c.className=matchMedia("(prefers-reduced-motion: reduce)").matches?"noise noise--calm":"noise",c.innerHTML=`<div class="noise__calm"><div><b>${_(((d=e.calm)==null?void 0:d.title)||e.title)}</b><span>${_(((y=e.calm)==null?void 0:y.text)||"")}</span></div></div>
    <button class="noise__skip" type="button">${n(a("skip"))}</button>`,document.body.appendChild(c),document.body.classList.add("noise-on");const i=[],p=(f,N)=>i.push(setTimeout(f,N)),m=matchMedia("(orientation: portrait) and (max-width: 600px)");let u=!1,v=!1;const g=()=>{if(!v){v=!0,i.forEach(clearTimeout),m.removeEventListener("change",I),document.removeEventListener("keydown",h);try{sessionStorage.setItem(xe,"1")}catch{}c.classList.add("is-gone"),document.body.classList.remove("noise-on"),setTimeout(()=>c.remove(),900)}},h=f=>f.key==="Escape"&&g();document.addEventListener("keydown",h),c.querySelector(".noise__skip").addEventListener("click",g);let x=7;const k=()=>(x=x*16807%2147483647)/2147483647,T=()=>{const f=t.map(r=>[k(),r]).sort((r,$)=>r[0]-$[0]).map(r=>r[1]),q=[...t.map(r=>[r,!1]),...f.map(r=>[r,!0])].map(([r,$],w)=>{const C=document.createElement("div");C.className="noise__b",C.textContent=r;const P=(!$&&k()<.3?30+k()*22:$?12+k()*10:16+k()*14)/7.2;return C.style.cssText=`left:${8+k()*84}%;top:${10+k()*80}%;--r:${(k()-.5)*16}deg;--fs:${P}vh;--tl:${15+k()*55}%`,c.insertBefore(C,c.firstChild),C});q.forEach((r,$)=>p(()=>{r.classList.add("is-on"),q.slice(0,Math.max(0,$-10)).forEach(w=>w.classList.add("is-dim"))},300+Math.round(4600*Math.pow($/q.length,.7)))),q.forEach((r,$)=>p(()=>r.classList.add("is-off"),5300+$*12)),p(()=>c.querySelector(".noise__calm").classList.add("is-on"),6900),p(g,9200)},s=m.matches;function I(){m.matches||u||(u=!0,setTimeout(()=>!v&&T(),s?2e3:0))}return m.addEventListener("change",I),I(),g}function ft(){const e=oe().map(t=>{const o=t.status==="open";return`<li>
        <a class="card panel ${o?"":"is-locked"}" ${o?`href="#/w/${encodeURIComponent(t.id)}"`:'aria-disabled="true"'} data-world="${n(t.id)}">
          <div class="card__img"><img src="${B("",t.cover||(t.folder?t.folder+"/cover.svg":""))}" alt="" loading="lazy"/>${o?"":`<span class="lock">🔒 ${n(a("soon"))}</span>`}</div>
          <div class="card__body">
            <h3 class="card__title" data-title></h3>
            <p data-desc></p>
          </div>
        </a>
      </li>`}).join("");G(`<section class="section">
      <h1 class="section__title">${n(a("chooseWorld"))}</h1>
      <p class="section__hint">${n(a("chooseWorldHint"))}</p>
      <ul class="grid grid--worlds">${e}</ul>
    </section>`,{back:"/"});for(const t of oe()){const o=S.querySelector(`[data-world="${CSS.escape(t.id)}"]`),c=(i,p)=>{o.querySelector("[data-title]").textContent=M(i),o.querySelector("[data-desc]").textContent=M(p)};t.status==="open"?V(t.id).then(i=>i&&c(t.title||i.title,t.description||i.description)):c(t.title,t.description)}S.querySelectorAll(".is-locked").forEach(t=>t.addEventListener("click",o=>o.preventDefault()))}async function bt(e){const t=await V(e);if(!t)return O(a("notFound"));const o=await Promise.all(t.heroes.map(async i=>i.playable?re(t,await ce(t,i.character)):[])),c=t.heroes.map((i,p)=>{const m=t.characters[i.character]||{},u=`#/w/${encodeURIComponent(e)}/h/${encodeURIComponent(i.character)}`,v=o[p].map(x=>x.id),g=v.length,h=v.filter(x=>D(e,i.character,x).done).length;return`<li>
        <a class="hero panel ${i.playable?"":"is-locked"}" ${i.playable?`href="${u}"`:'aria-disabled="true"'} style="--c:${n(m.color||"#888")}">
          <div class="hero__portrait">${m.portrait?`<img src="${B(t.folder,m.portrait)}" alt="" loading="lazy"/>`:""}
            ${i.playable?"":`<span class="lock">🔒 ${n(a("soon"))}</span>`}</div>
          <div class="hero__body">
            <h3 class="hero__name">${_(m.name)}</h3>
            <p class="hero__role">${_(m.role)}</p>
            <p class="hero__tag">${_(i.tagline)}</p>
            ${i.playable?`<span class="btn btn--primary btn--small btn--arrow">${n(a("play"))}</span>${g?`<span class="hero__progress">${n(a("progress",{done:h,total:g}))}</span>`:""}`:`<span class="hero__soon">${n(a("locked"))}</span>`}
          </div>
        </a>
      </li>`}).join("");G(`<section class="section">
      <p class="eyebrow">${_(t.title)}</p>
      <h1 class="section__title">${n(a("chooseHero"))}</h1>
      <p class="section__hint">${n(a("chooseHeroHint"))}</p>
      <ul class="grid grid--heroes">${c}</ul>
    </section>`,{back:"/worlds"}),S.querySelectorAll(".is-locked").forEach(i=>i.addEventListener("click",p=>p.preventDefault()))}async function He(e,t){const o=await V(e),c=o==null?void 0:o.heroes.find(p=>p.character===t);if(!c||!c.playable)return null;const i=(await re(o,await ce(o,t))).map(p=>({...p.data,id:p.id}));return{uni:o,hero:c,c:o.characters[t]||{},cases:i}}async function Te(e,t,o){const c=await He(e,t);if(!c)return O(a("notFound"),{notFound:!0});const{uni:i,hero:p,c:m,cases:u}=c,v=te(e,t);if(!u.length)return O(a("noCases"));const g=[...u.map((r,$)=>({kind:"case",cs:r,n:$+1})),{kind:"summary"}];let h;o==="summary"?h=g.length-1:o?h=Math.max(0,u.findIndex(r=>r.id===o)):(h=u.findIndex(r=>!D(e,t,r.id).done),h<0&&(h=g.length-1));const x=await ut()===v?"/":`/w/${encodeURIComponent(e)}`,k=n(m.color||"#888"),T=r=>{var $,w;return r.kind==="case"?B(i.folder,r.cs.cover||((w=($=r.cs.frames)==null?void 0:$[0])==null?void 0:w.image)):m.portrait?B(i.folder,m.portrait):""},s=r=>r.cs.thumb?B(i.folder,r.cs.thumb):T(r);G(`<section class="stage2" style="--c:${k}" aria-label="${n(a("cases"))}">
      <div class="stage2__slide" aria-live="polite"></div>
      <button class="stage2__turn stage2__turn--prev" data-go="-1" aria-label="${n(a("prev"))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
      <button class="stage2__turn stage2__turn--next" data-go="1" aria-label="${n(a("next"))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
      <nav class="stage2__strip" aria-label="${n(a("cases"))}">
        <ol>${g.map((r,$)=>{const w=r.kind==="case"?D(e,t,r.cs.id):null,C=r.kind==="case"?M(r.cs.title):a("summary"),U=w!=null&&w.best?" ★":w!=null&&w.done?" ✓":"",P=r.kind==="case"?`${a("caseNumber",{n:r.n})}: ${C}`:C;return`<li><button class="mini2 ${r.kind==="summary"?"mini2--end":""}" data-n="${$}" aria-label="${n(P)}">
            ${r.kind==="case"?`<img src="${s(r)}" alt="" loading="lazy"/>`:""}
            <span>${r.kind==="case"?`<b>${r.n}</b>`:""}<i>${n(C)}</i>${U}</span></button></li>`}).join("")}</ol></nav>
    </section>`,{back:x,stage:!0});const I=S.querySelector(".stage2__slide");m.portrait&&`${B(i.folder,m.portrait)}`,`${_(m.name)}`;const d=r=>{if(r.kind==="summary"){const U=u.filter(P=>D(e,t,P.id).best).length;return`<article class="slide2 slide2--summary">
        ${m.portrait?`<img class="slide2__art" src="${B(i.folder,m.portrait)}" alt=""/>`:""}
        <div class="cap2">
          <h1 class="cap2__title">${n(a("summaryTitle",{name:M(m.name)}))}</h1>
          <p class="cap2__sum">${n(a("summaryFound",{done:U,total:u.length}))}</p>
          <div class="cap2__meta"><a class="btn btn--primary btn--big btn--arrow" href="#${v}/summary">${n(a("openSummary"))}</a></div>
        </div>
      </article>`}const $=r.cs,w=D(e,t,$.id),C=w.best?`<span class="badge badge--best">★ ${n(a("completedBest"))}</span>`:w.done?`<span class="badge">${n(a("completed"))}</span>`:"";return`<article class="slide2">
      <img class="slide2__art" src="${T(r)}" alt=""/>
      <div class="cap2">
        <h1 class="cap2__title">${_($.title)}</h1>
        <p class="cap2__sum">${_($.summary)}</p>
        <div class="cap2__meta"><a class="btn btn--primary btn--big btn--arrow" href="#${v}/c/${encodeURIComponent($.id)}">${n(w.done?a("replay"):a("play"))}</a>${C}</div>
      </div>
    </article>`},y=(r,$=0)=>{h=Math.min(Math.max(r,0),g.length-1);const w=g[h];I.innerHTML=d(w),I.style.setProperty("--dir",$),I.firstElementChild.classList.toggle("is-moving",$!==0),S.querySelectorAll(".mini2").forEach(U=>U.setAttribute("aria-current",String(Number(U.dataset.n)===h))),S.querySelector(".stage2__turn--prev").disabled=h===0,S.querySelector(".stage2__turn--next").disabled=h===g.length-1;const C=w.kind==="summary"?"summary":w.cs.id;history.replaceState(null,"",`#${v}/e/${encodeURIComponent(C)}`)};S.querySelectorAll("[data-go]").forEach(r=>r.addEventListener("click",()=>y(h+Number(r.dataset.go),Number(r.dataset.go)))),S.querySelectorAll(".mini2").forEach(r=>r.addEventListener("click",()=>y(Number(r.dataset.n),Math.sign(Number(r.dataset.n)-h))));let f=null,N=null;I.addEventListener("pointerdown",r=>{f=r.clientX,N=r.clientY}),I.addEventListener("pointerup",r=>{if(f==null)return;const $=r.clientX-f,w=r.clientY-N;f=null,Math.abs($)>60&&Math.abs($)>Math.abs(w)*1.5&&y(h+($<0?1:-1),$<0?1:-1)});const q=r=>{document.querySelector("dialog[open]")||/INPUT|SELECT|TEXTAREA/.test(r.target.tagName)||(r.key==="ArrowRight"?y(h+1,1):r.key==="ArrowLeft"&&y(h-1,-1))};document.addEventListener("keydown",q),J=()=>document.removeEventListener("keydown",q),y(h)}async function $t(e,t){const o=await He(e,t);if(!o)return O(a("notFound"),{notFound:!0});const{uni:c,c:i,cases:p}=o,m=te(e,t);let u=0;const v=p.map((h,x)=>{var y,f;const k=D(e,t,h.id);k.best&&u++;const T=k.first||k.tried[0],s=(f=(y=h.choice)==null?void 0:y.options)==null?void 0:f.find(N=>N.id===T),I=`#${m}/c/${encodeURIComponent(h.id)}`,d=k.best?`<span class="badge badge--best">★ ${n(a("completedBest"))}</span>`:k.done?`<a class="btn btn--small" href="${I}">↺ ${n(a("tryAgain"))}</a>`:`<a class="btn btn--small btn--primary btn--arrow" href="${I}">${n(a("play"))}</a>`;return`<li class="summary__row panel">
        <span class="summary__num">${x+1}</span>
        <div class="summary__text">
          <strong>${_(h.title)}</strong>
          <span>${s?`${n(a("firstChoice"))}: ${_(s.label)}`:n(a("notStarted"))}</span>
        </div>
        ${d}
      </li>`}).join(""),g=p.filter(h=>D(e,t,h.id).best&&h.takeaway).map(h=>`<li class="strategy panel"><strong>${_(h.title)}</strong><p>${_(h.takeaway)}</p></li>`).join("");G(`<section class="section summary">
      <p class="eyebrow">${n(a("summary"))} · ${_(c.title)}</p>
      <h1 class="section__title">${n(a("summaryTitle",{name:M(i.name)}))}</h1>
      <p class="section__hint">${n(a("summaryFound",{done:u,total:p.length}))}</p>
      <ol class="summary__list">${v}</ol>
      <h2 class="section__sub">${n(a("strategies"))}</h2>
      ${g?`<ul class="grid strategies">${g}</ul>`:`<p class="section__hint">${n(a("strategiesEmpty"))}</p>`}
      <p class="summary__honest">${n(a("notMagic"))}</p>
    </section>`,{back:`${m}/e/summary`})}async function yt(e,t,o){var h;const c=await V(e),i=c==null?void 0:c.heroes.find(x=>x.character===t);if(!i||!i.playable)return O(a("notFound"),{notFound:!0});const p=await re(c,await ce(c,t)),m=p.findIndex(x=>x.id===o);if(m<0)return O(a("notFound"),{notFound:!0});const u={...p[m].data,id:o},v=(h=p[m+1])==null?void 0:h.id,g=te(e,t);S.className="player-root",J=ct(S,{universe:c,heroId:t,caseData:u,caseNumber:m+1,casesPath:`${g}/e/${encodeURIComponent(o)}`,nextPath:v?`${g}/c/${encodeURIComponent(v)}`:`${g}/summary`,isLast:!v,openModal:Ae})}function gt(){const e=document.createElement("div");e.className="rotate2",e.setAttribute("role","dialog"),e.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <rect x="38" y="14" width="44" height="78" rx="7" stroke-width="5" transform="rotate(-8 60 53)"/>
      <rect class="rotate2__new" x="22" y="70" width="78" height="40" rx="7" stroke-width="5"/>
      <path d="M96 22 q16 18 6 40" stroke-width="5"/><path d="M93 56 l9 7 6-10" stroke-width="5"/>
    </svg>
    <h2>${n(a("rotateTitle"))}</h2>
    <p>${n(a("rotateText"))}</p>`,document.body.appendChild(e)}(async()=>{try{await Ke()}catch(e){console.error(e),S.innerHTML='<p class="message">Не удалось загрузить материалы. Обновите страницу.</p>';return}Ze(),gt(),st(R.config),document.title=`${M(R.config.site.title)} — ${M(R.config.site.subtitle)}`,window.addEventListener("hashchange",W),W()})();
