(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
/* ---- le four s'ouvre ---- */
const hero=$('.hero'),stage=$('.stage'),cv=$('canvas'),img=$('.pain'),a0=$('.a0'),a1=$('.a1');let gl,U,prog=0,sm=0,t0=0,vis=true,raf=0,W,H,mx=.62,my=.3,lx=.62,ly=.3;
const phone=()=>innerWidth<=900;
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;uniform vec2 R,C,L,px;uniform float S,A,O,T,K;uniform sampler2D I;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
float lum(vec2 u){return dot(texture2D(I,u).rgb,vec3(.33));}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 d=f-C;
 float heat=(1.-O)*.9+.1;d+=vec2(n(f*.02+vec2(0,T*1.6))-.5,n(f*.02+vec2(9,T*1.6))-.5)*5.*heat*K;
 float c=cos(A),s=sin(A);vec2 u=vec2(c*d.x+s*d.y,-s*d.x+c*d.y)/S+.5;
 vec3 bg=vec3(.110,.063,.063);float w=n(f/K*vec2(.5,.06))*n(f/K*vec2(.06,.5));bg*=.9+.28*w;
 float r=length((f-C)/S);vec3 col=bg*(1.-.25*O)+vec3(.42,.10,.03)*exp(-r*r*5.)*(.35+.65*(1.-O))*smoothstep(0.,.25,O+.2);
 float al=0.;vec3 t=vec3(0.);
 if(u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.){vec4 x=texture2D(I,u);t=x.rgb;al=x.a;
  float e=.0035;vec2 g=vec2(lum(u+vec2(e,0))-lum(u-vec2(e,0)),lum(u+vec2(0,e))-lum(u-vec2(0,e)));g=vec2(c*g.x-s*g.y,s*g.x+c*g.y);
  vec2 l=(L-f)/S;float dl=length(l);vec3 N=normalize(vec3(-g*2.6,1.));vec3 V=normalize(vec3(l,.42));
  float df=max(dot(N,V),0.)*1.32/(1.+dl*dl*1.5);float sp=pow(max(dot(N,normalize(V+vec3(0,0,1))),0.),46.)*smoothstep(.38,.8,lum(u))*.32;
  float lu=dot(t,vec3(.33));vec3 em=pow(t,vec3(1.5))*vec3(1.5,.42,.12)*(.35+.9*smoothstep(.15,.7,lu));
  vec3 day=t*(.46+df*.66);day+=vec3(1.,.86,.62)*sp*(1.-smoothstep(.55,.95,lu))*1.2;day=day/(1.+max(day-.72,0.)*.9);
  float yk=exp(-pow(length(u-vec2(.478,.478))/.062,2.));day+=vec3(.16,.05,-.04)*yk;em+=vec3(1.,.42,.04)*yk*.85;
  float op=smoothstep(0.,1.,O*1.7-.7*length(u-vec2(.478,.478))*1.6);t=mix(em*smoothstep(-.1,.35,O),day,op);}
 col=mix(col,t,al);
 vec2 q=(f-C)/S;float st=fb(vec2(q.x*3.4+sin(q.y*4.+T*.5)*.25,q.y*2.1+T*.34));st=smoothstep(.5,.92,st)*exp(-pow(q.x*2.5,2.))*smoothstep(.42,-.1,q.y)*smoothstep(-.95,-.25,q.y);col+=vec3(1.,.93,.86)*st*.17*O;
 col+=(h(f+T)-.5)/210.;gl_FragColor=vec4(col,1.);}`;
function init(){gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)return false;
 const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
 const P=gl.createProgram();gl.attachShader(P,mk(gl.VERTEX_SHADER,VS));gl.attachShader(P,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return false;gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 U={};for(const k of['R','C','L','S','A','O','T','K','I'])U[k]=gl.getUniformLocation(P,k);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);return true}
let K=1;function size(){W=stage.clientWidth;H=stage.clientHeight;if(!gl)return;K=Math.min(devicePixelRatio||1,phone()?1.6:1.5);cv.width=W*K;cv.height=H*K;gl.viewport(0,0,cv.width,cv.height)}
function read(){const r=hero.getBoundingClientRect();prog=cl(-r.top/Math.max(1,r.height-innerHeight))}
function draw(now){raf=0;if(!vis||document.hidden)return;if(!t0)t0=now;const T=(now-t0)/1000;sm+=(prog-sm)*.12;if(Math.abs(prog-sm)<.0004)sm=prog;
 const p=ss(.12,.78,sm),ph=phone(),mix=(a,b)=>a+(b-a)*p;lx+=(mx-lx)*.06;ly+=(my-ly)*.06;
 const sh=innerHeight<=720;const s0=ph?Math.min(W*1.5,H*.82):Math.min(H*1.1,W*.82),s1=ph?Math.min(W*1.34,H*.72):Math.min(W*.8,H*1.02);
 const cx=mix(W*(ph?.56:.70),W*.5),cy=mix(H*(ph?(sh?.86:.73):.56),H*(ph?.36:.41)),sc=mix(s0,s1);
 gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.C,cx*K,cy*K);gl.uniform1f(U.S,sc*K);gl.uniform1f(U.A,mix(0,-1.173));gl.uniform1f(U.O,ss(.15,2.6,T));gl.uniform1f(U.T,T);gl.uniform1f(U.K,K);
 gl.uniform2f(U.L,(cx+(lx-.5)*sc*1.1)*K,(cy+(ly-.5)*sc*1.1)*K);gl.drawArrays(gl.TRIANGLES,0,3);acts(sm);raf=requestAnimationFrame(draw)}
function acts(p){const o=1-ss(.1,.34,p),q=ss(.44,.68,p);a0.style.opacity=o;a0.style.transform=`translateY(${-(1-o)*50}px)`;a0.style.visibility=o<.02?'hidden':'visible';a1.style.opacity=q;a1.style.transform=`translateY(${(1-q)*36}px)`;a1.style.visibility=q<.02?'hidden':'visible'}
const kick=()=>{if(!raf&&gl)raf=requestAnimationFrame(draw)};
if(!still){(img.decode?img.decode():Promise.resolve()).catch(()=>{}).then(()=>{try{if(init()){root.classList.add('gl');size();kick()}else gl=null}catch(e){gl=null;console.warn(e)}
 if(!gl){addEventListener('scroll',()=>{read();const p=ss(.12,.78,prog);img.style.transform=`translate(${-20*p}%,${-10*p}%) rotate(${67.2*-1*p}deg)`;acts(prog)},{passive:true})}});
 addEventListener('resize',()=>{size();read();kick()});new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)kick()}).observe(stage);document.addEventListener('visibilitychange',kick);
 if(matchMedia('(hover:hover)').matches)stage.addEventListener('pointermove',e=>{mx=cl(e.clientX/W);my=cl(e.clientY/H)},{passive:true});
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();root.classList.remove('gl');gl=null})}
/* ---- barre ---- */
const top=$('.top'),bar=$('.bar'),resa=$('#reserver');let ly0=scrollY;function onS(){const y=scrollY,e=hero.getBoundingClientRect().bottom;top.classList.toggle('on',e<90);top.classList.toggle('hide',e<0&&y>ly0+2||(e<0&&top.classList.contains('hide')&&y>=ly0-2));ly0=y;read();const r=resa.getBoundingClientRect();bar.classList.toggle('off',y<120||(r.top<innerHeight*.7&&r.bottom>innerHeight*.4))}addEventListener('scroll',onS,{passive:true});onS();
/* ---- apparitions ---- */
if(!still&&'IntersectionObserver'in window){root.classList.add('rr');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.rv').forEach(e=>io.observe(e))}
/* ---- carte ---- */
const tabs=$$('[role=tab]'),pan=id=>$('#'+id);function sel(t,f){tabs.forEach(b=>{const on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;pan(b.getAttribute('aria-controls')).hidden=!on});const l=t.parentNode;l.scrollTo({left:t.offsetLeft-l.clientWidth/2+t.offsetWidth/2,behavior:still?'auto':'smooth'});if(f)t.focus({preventScroll:true})}
tabs.forEach((t,i)=>{t.onclick=()=>{sel(t);const c=$('.tabs'),y=c.getBoundingClientRect().top;if(y<=1&&phone()){const p=pan(t.getAttribute('aria-controls')).getBoundingClientRect().top;scrollBy({top:p-c.offsetHeight-12,behavior:'auto'})}};t.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();sel(tabs[(i+k+tabs.length)%tabs.length],1)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();sel(tabs[e.key==='Home'?0:tabs.length-1],1)}}});sel(tabs[0]);
/* ---- horaires (heure de Paris) ---- */
const HR={0:[[720,900],[1020,1320]],1:[],6:[[720,900],[1020,1320]]};[2,3,4,5].forEach(d=>HR[d]=[[720,870],[1110,1320]]);const J=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'],M=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],hh=m=>Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'');
const paris=()=>{const o=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date()).map(p=>[p.type,+p.value]));return{d:new Date(Date.UTC(o.year,o.month-1,o.day)),m:(o.hour%24)*60+o.minute}};
function open(){const n=paris(),w=n.d.getUTCDay();let ok=false,t='';const c=HR[w].find(r=>n.m>=r[0]&&n.m<r[1]);if(c){ok=true;t='Ouvert, jusqu’à '+hh(c[1])}else{const nx=HR[w].find(r=>r[0]>n.m);if(nx)t='Fermé, ouvre à '+hh(nx[0]);else for(let i=1;i<8;i++){const k=(w+i)%7;if(HR[k].length){t='Fermé, ouvre '+(i===1?'demain':J[k])+' à '+hh(HR[k][0][0]);break}}}
 $$('[data-open]').forEach(e=>{e.textContent=t;e.hidden=false;e.classList.toggle('ok',ok)});$$('#hours tr').forEach(r=>r.classList.toggle('auj',+r.dataset.d===w))}open();setInterval(open,6e4);
/* ---- réservation ---- */
const S={d:null,h:null,n:2},days=$('#days'),hrs=$('#hrs'),send=$('#send'),sum=$('#sum');const btn=(t,f)=>{const b=document.createElement('button');b.type='button';b.innerHTML=t;b.setAttribute('aria-pressed','false');b.onclick=()=>{$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===b));f();upd()};return b};
const n=paris();for(let i=0,k=0;k<8&&i<14;i++){const d=new Date(+n.d+i*864e5),w=d.getUTCDay();const sl=[];HR[w].forEach(([a,z])=>{for(let m=a;m<=z-60;m+=30)if(i||m>n.m+45)sl.push(m)});if(!sl.length)continue;k++;const b=btn(`${i?J[w].slice(0,3)+'.':'auj.'}<b>${d.getUTCDate()}</b>`,()=>{S.d=d;S.h=null;hrs.replaceChildren(...sl.map(m=>btn(hh(m),()=>S.h=m)))});b.setAttribute('aria-label',`${J[w]} ${d.getUTCDate()} ${M[d.getUTCMonth()]}`);days.append(b)}
const chg=k=>{S.n=cl(S.n+k,1,20);$('#n').textContent=S.n;upd()};$('#less').onclick=()=>chg(-1);$('#more').onclick=()=>chg(1);$('#nom').oninput=()=>upd();
function upd(){const ok=S.d&&S.h!=null;if(!ok){sum.textContent=S.d?'Il manque l’heure.':'';send.removeAttribute('href');send.setAttribute('aria-disabled','true');return}const j=`${J[S.d.getUTCDay()]} ${S.d.getUTCDate()} ${M[S.d.getUTCMonth()]}`,p=S.n+(S.n>1?' personnes':' personne'),nm=$('#nom').value.trim();sum.textContent=`${p}, ${j} à ${hh(S.h)}`;send.href='sms:+33669352358?&body='+encodeURIComponent(`Bonjour, je souhaite réserver une table pour ${p}, ${j} à ${hh(S.h)}${nm?', au nom de '+nm:''}. Merci !`);send.setAttribute('aria-disabled','false')}upd();
})();
