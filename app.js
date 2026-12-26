(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('lmed.'+k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem('lmed.'+k,JSON.stringify(v))}catch{}};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* Écriture simplifiée : « aghroum », « a3bbout », « tamghart » retrouvent aɣrum, aɛebbuṭ, tamɣart */
const fold=s=>s.toLowerCase().replace(/tch/g,'c').replace(/ch/g,'c').replace(/gh|ɣ|γ/g,'g').replace(/dj|ǧ/g,'j').replace(/kh/g,'x').replace(/ou/g,'u').replace(/th/g,'t').replace(/dh/g,'d').replace(/œ/g,'oe').replace(/[ɛε3ʿ]/g,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').replace(/([a-z])\1+/g,'$1').trim();
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe');
const ICO='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" /><path fill="none" stroke="currentColor" stroke-width="2" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>';
const CAT={nm:'nom masculin',nf:'nom féminin',v:'verbe',adj:'adjectif',adv:'adverbe',prep:'préposition',conj:'conjonction',interr:'mot interrogatif',pron:'pronom',part:'particule',num:'nombre',interj:'interjection',loc:'expression'};
const hasSon=id=>window.AUDIO&&AUDIO[id];
const son=id=>hasSon(id)?`<button class="son" data-son="${id}" aria-label="Écouter la phrase">${ICO}</button>`:'<span></span>';
const ex=(e,hl)=>`<div class="ex">${son(e[2])}<div><p class="k" lang="kab">${hl?hl(e[0]):esc(e[0])}</p><p class="f">${hl?hl(e[1]):esc(e[1])} <a href="https://tatoeba.org/fr/sentences/show/${e[2]}">source</a></p></div></div>`;
let lec=null;
const play=(id,b)=>{if(lec)lec.pause();$$('.son.on').forEach(x=>x.classList.remove('on'));
  const web=`https://tatoeba.org/audio/download/${AUDIO[id]}`,a=new Audio(`audio/${id}.mp3`);lec=a;b&&b.classList.add('on');
  const fin=()=>b&&b.classList.remove('on');a.onended=fin;let t=0;
  a.onerror=()=>{if(t++){fin();b&&(b.title='Enregistrement indisponible sans connexion');return}a.src=web;a.play().catch(()=>{})};
  a.play().catch(()=>{})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-son]');if(b)play(b.dataset.son,b);
  const k=e.target.closest('.keys button');if(k){const i=document.getElementById(k.parentNode.dataset.for),p=i.selectionStart??i.value.length;i.value=i.value.slice(0,p)+k.textContent+i.value.slice(i.selectionEnd??p);i.focus();i.setSelectionRange(p+1,p+1);i.dispatchEvent(new Event('input',{bubbles:true}))}});
const keys=()=>$$('.keys').forEach(k=>{if(!k.children.length)k.innerHTML=[...'ɣɛḥḍṭẓṣṛčǧ'].map(c=>`<button type="button">${c}</button>`).join('')});
const frm=d=>[d[2]&&`annexion : <b>${esc(d[2])}</b>`,d[3]&&`pluriel : <b>${esc(d[3])}</b>`];
const formes=d=>(d[1]==='v'?[d[2]&&`accompli (il) : <b>${esc(d[2])}</b>`,d[3]&&`inaccompli (il) : <b>${esc(d[3])}</b>`]:frm(d)).filter(Boolean).join(', ');
const page=document.body.dataset.page;

const P={
index(){const l=DICO.filter(d=>d[6].length&&/^n|v|adj/.test(d[1])),n=new Date(),j=Math.floor((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()))/864e5),d=l[j*37%l.length],e=d[6][0];
  $('#motjour').innerHTML=`<div><p>Le mot du jour</p><p class="w" lang="kab">${esc(d[0])}</p><p>${esc(d[4])}</p></div><div><p lang="kab"><b>${esc(e[0])}</b></p><p>${esc(e[1])}</p><p><a href="dictionnaire.html#${encodeURIComponent(d[0])}">Voir dans le dictionnaire</a></p></div>`},

dictionnaire(){const q=$('#q'),th=$('#theme'),se=$('#sens'),res=$('#res');let n=40,tm;
  const D=DICO.map(d=>({d,k:[d[0],d[2],d[3]].filter(Boolean).map(fold),f:plain(d[4])})),T=[...new Set(DICO.map(d=>d[5]))];
  th.innerHTML='<option value="">Tous les thèmes</option>'+T.map(t=>`<option>${esc(t)}</option>`).join('');
  const note=(o,s,p)=>{let m=0;if(se.value!=='f')for(const k of o.k)m=Math.max(m,k===s?100:s.length>1&&k.startsWith(s)?70-k.length:s.length>2&&k.includes(s)?30:0);
    if(se.value!=='k'){const w=o.f.split(/[^a-z0-9]+/);m=Math.max(m,o.f.split(/[,;(]/).some(x=>x.trim().replace(/^(le|la|les|l'|mon|ma|se|s'|etre) ?/,'')===p||x.trim()===p)?95:w.includes(p)?80:p.length>2&&w.some(x=>x.startsWith(p))?50:p.includes(' ')&&o.f.includes(p)?60:0)}return m};
  const art=({d})=>`<article><h3 lang="kab">${esc(d[0])}</h3><span class="cat">${CAT[d[1]]||''}</span><p class="tr">${esc(d[4])}</p>${formes(d)?`<p class="frm">${formes(d)}</p>`:''}${d[6].map(e=>ex(e)).join('')}</article>`;
  const go=()=>{const v=q.value.trim(),s=fold(v),p=plain(v);let r=D.filter(o=>!th.value||o.d[5]===th.value);
    if(v)r=r.map(o=>[note(o,s,p),o]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
    $('#count').textContent=r.length?`${r.length} mot${r.length>1?'s':''}`:'Aucun mot trouvé dans le dictionnaire.';res.innerHTML=r.slice(0,n).map(art).join('');$('#plus').hidden=r.length<=n;clearTimeout(tm);
    if(v.length>2)tm=setTimeout(()=>phrases(v),250);else $('#phr').hidden=true};
  let wait;const phrases=v=>{if(!window.PHRASES){if(!wait){wait=document.createElement('script');wait.src='data/phrases.js';wait.onload=()=>phrases(q.value.trim());document.body.append(wait)}return}
    if(v.length<3)return;const e=v.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),rx=new RegExp(`(?<![\\p{L}])${e}(?![\\p{L}])`,'iu'),o=[];
    for(const p of PHRASES){if((se.value!=='f'&&rx.test(p[0]))||(se.value!=='k'&&rx.test(p[1]))){o.push(p);if(o.length===12)break}}
    const hl=t=>{const m=rx.exec(t);return m?esc(t.slice(0,m.index))+'<mark>'+esc(m[0])+'</mark>'+esc(t.slice(m.index+m[0].length)):esc(t)};
    $('#phr').hidden=!o.length;$('#phl').innerHTML=o.map(p=>ex(p,hl)).join('')};
  const re=()=>{n=40;go()};q.oninput=re;th.onchange=re;se.onchange=re;$('#plus').onclick=()=>{n+=60;go()};$('#dform').onsubmit=e=>{e.preventDefault();re()};
  const h=()=>{if(location.hash){q.value=decodeURIComponent(location.hash.slice(1));re()}};addEventListener('hashchange',h);h();go()},

lecons(){const app=$('#app');
  const liste=()=>{document.title='Leçons de kabyle';const s=load('score',{}),f=LECONS.filter((_,i)=>s[i+1]>=70).length;
    app.innerHTML=`<section class="blue band head"><h1>Les leçons</h1><p>${LECONS.length} chapitres courts, chacun avec des exemples et un quiz. Suivez l'ordre, ou allez droit à ce qui vous manque.</p><div class="jauge" role="img" aria-label="${f} chapitres réussis sur ${LECONS.length}"><i style="width:${f/LECONS.length*100}%"></i></div><p>${f} chapitre${f>1?'s':''} réussi${f>1?'s':''} sur ${LECONS.length}</p></section><section class="band"><ol class="liste">${LECONS.map((l,i)=>`<li><a href="#${i+1}"><span class="n">${i+1}</span><span><h3>${esc(l.f)}</h3><p>${esc(l.r)}</p></span><span class="pc">${s[i+1]!=null?s[i+1]+' %':''}</span></a></li>`).join('')}</ol></section>`};
  const bloc=([t,x])=>t==='p'?`<p>${x}</p>`:t==='h'?`<h2>${esc(x)}</h2>`:`<div class="tw"><table><thead><tr>${x[0].map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${x.slice(1).map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const vue=n=>{const l=LECONS[n-1];document.title=l.f;
    app.innerHTML=`<section class="blue band head"><p><a href="#">Toutes les leçons</a></p><h1>${n}. ${esc(l.f)}</h1><p class="kab" lang="kab">${esc(l.k)}</p></section><section class="band"><div class="lecon">${l.b.map(bloc).join('')}<h2>Exemples</h2>${l.x.map(e=>ex(e)).join('')}</div></section><section class="quiz band" id="quiz"><div></div></section>`;
    quiz(l,n,$('#quiz>div'))};
  const go=()=>{const n=+location.hash.slice(1);n>=1&&n<=LECONS.length?vue(n):liste();scrollTo(0,0)};addEventListener('hashchange',go);go()},

conjugaison(){const s=$('#verbe'),N=['nekk (je)','kečč, kemm (tu)','netta (il)','nettat (elle)','nekkni (nous)','kunwi (vous, h.)','kunemti (vous, f.)','nutni (ils)','nutenti (elles)'];
  s.innerHTML=CONJ.map((c,i)=>`<option value="${i}">${esc(c[0])} : ${esc(c[1])}</option>`).join('');
  const go=()=>{const c=CONJ[s.value],f=x=>x?esc(x[0])+(x[1]?'':' *'):'';$('#tab').innerHTML=`<h2><span lang="kab">${esc(c[0])}</span>, ${esc(c[1])}</h2><div class="tw"><table><thead><tr><th scope="col">Personne</th><th scope="col">Accompli (passé)</th><th scope="col">Futur</th><th scope="col">Inaccompli (présent, habitude)</th></tr></thead><tbody lang="kab">${N.map((n,i)=>`<tr><td>${n}</td><td>${f(c[2][i])}</td><td>ad ${f(c[3][i])}</td><td>${f(c[4]&&c[4][i])}</td></tr>`).join('')}</tbody></table></div>`;save('verbe',s.value)};
  s.value=load('verbe','0');if(!s.value)s.value='0';s.onchange=go;go()},

lectures(){const app=$('#app');
  const liste=()=>{document.title='Lectures en kabyle';app.innerHTML=`<section class="blue band head"><h1>Lectures</h1><p>Lisez en kabyle, touchez un mot pour connaître son sens et affichez la traduction quand vous en avez besoin.</p></section><section class="band"><ol class="liste">${LECTURES.map((l,i)=>`<li><a href="#${i+1}"><span class="n">${i+1}</span><span><h3 lang="kab">${esc(l.k)}</h3><p>${esc(l.f)}</p></span><span class="src">${esc(l.n)}</span></a></li>`).join('')}</ol><p style="margin-top:2rem">Envie d'un livre entier ? <a href="bibliotheque.html">Voir la bibliothèque</a>.</p></section>`};
  const mots=t=>t.split(/([\p{L}]+)/u).map(w=>GLOSES[w.toLowerCase()]?`<button type="button" data-m="${esc(w)}">${esc(w)}</button>`:esc(w)).join('');
  const vue=n=>{const l=LECTURES[n-1];document.title=l.f;let br=0;
    app.innerHTML=`<section class="blue band head"><p><a href="#">Toutes les lectures</a></p><h1 lang="kab">${esc(l.k)}</h1><p>${esc(l.f)}. Niveau : ${esc(l.n.toLowerCase())}.</p></section><section class="band">${l.s==='relire'?'<p class="av">Texte à relire : il n\'a pas encore été validé par un locuteur.</p>':''}<p><button class="btn alt" id="tr" aria-pressed="true">Masquer la traduction</button></p><div class="txt" id="txt">${l.l.map(x=>{if(!x){br=1;return''}const c=br?' br':'';br=0;return`<div class="ln${c}"><p class="k" lang="kab">${mots(x[0])}</p><p class="f">${esc(x[1])}</p></div>`}).join('')}</div><p class="src txt">${esc(l.src)}</p><div class="suiv">${n<LECTURES.length?`<a class="btn" href="#${n+1}">Lecture suivante</a>`:'<a class="btn" href="bibliotheque.html">Voir la bibliothèque</a>'}</div></section><div class="glo" id="glo" role="status" hidden></div>`;
    $('#tr').onclick=e=>{const c=$('#txt').classList.toggle('cach');e.target.textContent=c?'Afficher la traduction':'Masquer la traduction';e.target.setAttribute('aria-pressed',!c)};
    $('#txt').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;$$('#txt .on').forEach(x=>x.classList.remove('on'));b.classList.add('on');const g=$('#glo');g.hidden=false;g.innerHTML=`<b lang="kab">${esc(b.dataset.m)}</b> : ${esc(GLOSES[b.dataset.m.toLowerCase()])}`}};
  const go=()=>{const n=+location.hash.slice(1);n>=1&&n<=LECTURES.length?vue(n):liste();scrollTo(0,0)};addEventListener('hashchange',go);go()},

reviser(){const s=$('#rtheme'),c=$('#carte'),T=[...new Set(DICO.map(d=>d[5]))];let cur,last;
  s.innerHTML=T.map(t=>`<option>${esc(t)}</option>`).join('');s.value=load('theme',T[0]);if(!s.value)s.value=T[0];
  const cle=d=>d[0]+'|'+d[4],pick=()=>{const b=load('boites',{}),l=DICO.filter(d=>d[5]===s.value),w=l.map(d=>cle(d)===last?0:[8,4,2,1][b[cle(d)]??1]);let r=Math.random()*w.reduce((a,x)=>a+x,0);for(let i=0;i<l.length;i++)if((r-=w[i])<0)return l[i];return l[0]};
  const vue=dos=>{const b=load('boites',{}),l=DICO.filter(d=>d[5]===s.value),ok=l.filter(d=>b[cle(d)]===3).length,d=cur;
    c.innerHTML=`<p role="status">${ok} mot${ok>1?'s':''} bien connu${ok>1?'s':''} sur ${l.length}</p><div class="carte"><p class="w" lang="kab">${esc(d[0])}</p>${dos?`<p style="font-size:1.4rem;margin:.6rem 0">${esc(d[4])}</p>${formes(d)?`<p>${formes(d)}</p>`:''}${d[6][0]?ex(d[6][0]):''}`:`<p>${CAT[d[1]]||''}</p>`}</div><div class="suiv">${dos?'<button class="btn" data-r="1">Je le savais</button><button class="btn alt" data-r="0">À revoir</button>':'<button class="btn" data-r="t">Retourner la carte</button>'}</div>`;
    $$('[data-r]',c).forEach(x=>x.onclick=()=>{if(x.dataset.r==='t')vue(true);else{const b=load('boites',{});b[cle(d)]=x.dataset.r==='1'?Math.min(3,(b[cle(d)]??1)+1):0;save('boites',b);last=cle(d);cur=pick();vue(false)}$('[data-r]',c).focus()})};
  s.onchange=()=>{save('theme',s.value);cur=pick();vue(false)};cur=pick();vue(false)},

credits(){$('#cau').textContent=CREDITS.auteurs.join(', ');$('#caa').textContent=CREDITS.audio.join(', ')}
};

function quiz(l,n,box){
  const court=l.x.filter(e=>{const w=e[0].split(' ').length;return w>=3&&w<=6}),snd=l.x.filter(e=>hasSon(e[2]));
  const Q=[...mix(l.q),...mix(court).slice(0,2).map(e=>({t:'o',e})),...(snd.length>3?mix(snd).slice(0,1).map(e=>({t:'s',e,o:mix(snd.filter(x=>x!==e)).slice(0,3)})):[])];
  let i=0,bon=0;const rate=[];
  const fin=()=>{const p=Math.round(bon/Q.length*100),s=load('score',{});s[n]=Math.max(s[n]??0,p);save('score',s);
    box.innerHTML=`<h2>${p>=70?'Chapitre réussi':'Encore un petit effort'}</h2><p class="qt">${bon} bonne${bon>1?'s':''} réponse${bon>1?'s':''} sur ${Q.length}</p>${rate.length?`<p>À revoir :</p><ul>${rate.map(r=>`<li>${r}</li>`).join('')}</ul>`:'<p>Aucune erreur. Igerrez!</p>'}<div class="suiv">${n<LECONS.length?`<a class="btn" href="#${n+1}">Leçon suivante</a>`:'<a class="btn" href="lectures.html">Passer aux lectures</a>'}<button class="btn alt" id="again">Refaire le quiz</button></div>`;$('#again').onclick=()=>quiz(l,n,box)};
  const verdict=(ok,sol,plus)=>{if(ok)bon++;else rate.push(`${sol}`);const f=document.createElement('div');f.setAttribute('role','status');
    f.innerHTML=`<p class="fb1 ${ok?'g':'r'}">${ok?'Exact.':'Pas tout à fait. La réponse : '+sol+'.'}</p>${plus?`<p>${plus}</p>`:''}<button class="btn" id="next">${i+1<Q.length?'Question suivante':'Voir le résultat'}</button>`;box.append(f);$('#next').onclick=()=>{i++;i<Q.length?pose():fin()};$('#next').focus({preventScroll:true})};
  const choix=(o,a,done)=>{const d=document.createElement('div');d.className='opts';mix(o).forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{$$('button',d).forEach(x=>{x.disabled=true;if(x.textContent===a)x.className='ok'});if(t!==a)b.className='ko';done(t===a)};d.append(b)});box.append(d)};
  const pose=()=>{const q=Q[i];const h=t=>box.innerHTML=`<h2>Quiz</h2><p>Question ${i+1} sur ${Q.length}</p><p class="qt">${t}</p>`;
    if(q.t==='m'){h(q.q);choix([q.a,...q.o],q.a,ok=>verdict(ok,`<b>${esc(q.a)}</b>`,q.e))}
    else if(q.t==='s'){h('Quelle phrase entendez-vous ?');box.insertAdjacentHTML('beforeend',son(q.e[2]));choix([q.e[0],...q.o.map(x=>x[0])],q.e[0],ok=>verdict(ok,`<b>${esc(q.e[0])}</b>`,esc(q.e[1])))}
    else if(q.t==='e'){h(`Écrivez en kabyle : ${esc(q.q)}`);box.insertAdjacentHTML('beforeend','<form><div class="bar"><input id="rep" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Votre réponse"><button class="btn">Vérifier</button></div><div class="keys" data-for="rep"></div></form>');keys();
      const f=$('form',box);f.onsubmit=e=>{e.preventDefault();const v=$('#rep').value.trim();if(!v||f.dataset.f)return;f.dataset.f=1;$('.btn',f).disabled=true;const nt=s=>s.toLowerCase().replace(/[^\p{L}]+/gu,' ').trim(),ok=q.a.some(a=>fold(a)===fold(v)),pile=q.a.some(a=>nt(a)===nt(v));verdict(ok,`<b lang="kab">${esc(q.a[0])}</b>`,ok&&!pile?`L'orthographe exacte : <b lang="kab">${esc(q.a[0])}</b>`:'')}}
    else{const w=q.e[0].replace(/\s+([!?.])/g,'$1').split(' ');h(`Remettez les mots dans l'ordre : ${esc(q.e[1])}`);box.insertAdjacentHTML('beforeend','<div class="tok rep" aria-label="Votre phrase"></div><div class="tok pio"></div><button class="btn" id="val" disabled>Vérifier</button>');
      const r=$('.rep',box),p=$('.pio',box),v=$('#val');mix(w).forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t.replace(/[!?.,]+$/,'').toLowerCase();b.dataset.t=t;b.onclick=()=>{if(v.dataset.f)return;(b.parentNode===p?r:p).append(b);v.disabled=p.children.length>0};p.append(b)});
      v.onclick=()=>{v.dataset.f=1;v.disabled=true;const nz=a=>a.map(x=>x.replace(/[!?.,]+$/,'').toLowerCase()).join(' ');verdict(nz([...r.children].map(b=>b.dataset.t))===nz(w),`<b lang="kab">${esc(q.e[0])}</b>`)}}};
  box.innerHTML=`<h2>Quiz du chapitre</h2><p>${Q.length} questions. Il faut 70 % de bonnes réponses pour valider le chapitre.</p><button class="btn" id="deb">Commencer le quiz</button>`;$('#deb').onclick=pose}

keys();P[page]&&P[page]();
})();
