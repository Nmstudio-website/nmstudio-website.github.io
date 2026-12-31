(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const hero=$('.hero'),stage=$('.stage'),cv=$('canvas'),im=$('.toit'),ch=$('.champs'),a0=$('.a0'),a1=$('.a1');let gl,U,prog=0,sm=0,t0=0,vis=true,raf=0,W,H,K=1,mx=0,lx=0;const phone=()=>innerWidth<=900;
/* ---- sous la yourte : la lumière fait le tour, puis on sort par le toit ---- */
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;uniform vec2 R,C,Oc;uniform float S,Os,T,D,Z,Ph;uniform sampler2D I,X;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
 vec2 hub=vec2(.5557,.3789);vec2 u=(f-C)/vec2(S,S*.75)+hub;
 vec2 o=(f-Oc)/vec2(Os,Os*.6664)+vec2(.5,.5);o=vec2(1.-abs(1.-abs(o.x)),1.-abs(1.-abs(o.y)));vec3 sky=texture2D(X,o).rgb;
 float day=smoothstep(.1,1.,D);vec3 night=vec3(.035,.06,.12)+dot(sky,vec3(.33))*vec3(.05,.08,.16);
 vec3 dawn=sky*vec3(1.12,.86,.66);vec3 outc=mix(night,mix(dawn,sky,smoothstep(.55,1.,D)),day);
 vec4 w=texture2D(I,clamp(u,.002,.998));vec2 q=(u-hub)*vec2(1.,1.12);float r=length(q);float a=atan(q.y,q.x);
 float sw=D*8.2-1.1;float an=mod(a+2.2,6.2832);float lit=smoothstep(an-.1,an+1.5,sw);
 float edge=exp(-pow((sw-.7-an)/.55,2.))*(1.-smoothstep(.85,1.,D));
 float slow=.5+.5*cos(a-T*.12-Ph*1.4);
 vec3 base=pow(w.rgb,vec3(1.12));float lu=dot(base,vec3(.33));
 vec3 dark=base*vec3(.10,.085,.11);vec3 sun=base*mix(vec3(.62,.5,.42),vec3(1.06,.97,.86),slow*.75+.12);
 vec3 col=mix(dark,sun,lit);col+=base*vec3(1.,.62,.28)*edge*1.15;
 float halo=exp(-max(r-.17,0.)*7.)*day;col+=vec3(.9,.74,.52)*halo*.16*(.5+lu);
 col*=1.-smoothstep(.25,.75,r)*.42;
 float wa=w.a;if(u.x<.0||u.y<.0||u.x>1.||u.y>1.)wa*=1.;wa*=1.-smoothstep(.60,.94,Z);
 col=mix(col,vec3(1.,.95,.86)*lu,smoothstep(.35,.9,Z)*.3);
 vec3 c=mix(outc,col,wa);c+=(h(f+T)-.5)/190.;gl_FragColor=vec4(c,1.);}`;
function tex(unit,img){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v)}
function init(){gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)return false;const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
 const P=gl.createProgram();gl.attachShader(P,mk(gl.VERTEX_SHADER,VS));gl.attachShader(P,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return false;gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 U={};for(const k of['R','C','Oc','S','Os','T','D','Z','Ph','I','X'])U[k]=gl.getUniformLocation(P,k);tex(0,im);tex(1,ch);gl.uniform1i(U.I,0);gl.uniform1i(U.X,1);return true}
function size(){W=stage.clientWidth;H=stage.clientHeight;if(!gl)return;K=Math.min(devicePixelRatio||1,phone()?1.7:1.5);cv.width=W*K;cv.height=H*K;gl.viewport(0,0,cv.width,cv.height)}
function read(){const r=hero.getBoundingClientRect();prog=cl(-r.top/Math.max(1,r.height-innerHeight))}
function draw(now){raf=0;if(!vis||document.hidden)return;if(!t0)t0=now;const T=(now-t0)/1000;sm+=(prog-sm)*.11;if(Math.abs(prog-sm)<.0004)sm=prog;lx+=(mx-lx)*.05;const ph=phone(),D=Math.max(cl(T/3),ss(0,.12,sm));
 const z=ss(.1,.8,sm),zoom=Math.pow(30,z)*(1.06-.06*ss(0,4,T)),s=Math.max(W,H/.75)*(ph?1.02:1.04);
 const hx0=ph?W*.5:W*.6,hy0=ph?H*.29:Math.max(H*.36,s*.75*.3789),k=ss(0,.5,z),cx=hx0+(W*.5-hx0)*k,cy=hy0+(H*.45-hy0)*k;
 const cover=Math.max(W,H/.6664),os=cover*(2.1-1.06*ss(.15,1,z)),oy=os*.6664,e=ss(.2,1,z),fy=.085+(.43-.085)*e,fx=ph?.62-.0*e:.5;
 let ox=W*.5-(fx-.5)*os,oc=(hy0+(H*.5-hy0)*e)-(fy-.5)*oy;if(e>.98){oc=cl(oc,H-oy/2,oy/2)}ox=cl(ox,W-os/2,os/2);
 gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.C,(cx+lx*-10*(1-z))*K,cy*K);gl.uniform2f(U.Oc,(ox+lx*8*(1-z))*K,oc*K);gl.uniform1f(U.S,s*zoom*K);gl.uniform1f(U.Os,os*K);gl.uniform1f(U.T,T);gl.uniform1f(U.D,D);gl.uniform1f(U.Z,z);gl.uniform1f(U.Ph,lx);gl.drawArrays(gl.TRIANGLES,0,3);acts(sm);raf=requestAnimationFrame(draw)}
function acts(p){const o=1-ss(.05,.24,p),q=ss(.74,.9,p);a0.style.opacity=o;a0.style.transform=`translateY(${-(1-o)*46}px)`;a0.style.visibility=o<.02?'hidden':'visible';a1.style.opacity=q;a1.style.visibility=q<.02?'hidden':'visible'}
const kick=()=>{if(!raf&&gl)raf=requestAnimationFrame(draw)},plain=()=>{gl=null;root.classList.remove('gl');root.classList.add('still')};
if(still)plain();else{const rdy=i=>i.decode?i.decode().catch(()=>{}):Promise.resolve();Promise.all([rdy(im),rdy(ch)]).then(()=>{try{if(init()){root.classList.add('gl');size();read();sm=prog;kick()}else plain()}catch(e){plain();console.warn(e)}});
 addEventListener('resize',()=>{size();read();kick()});new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)kick()}).observe(stage);document.addEventListener('visibilitychange',kick);if(matchMedia('(hover:hover)').matches)stage.addEventListener('pointermove',e=>{mx=e.clientX/W-.5},{passive:true});cv.addEventListener('webglcontextlost',e=>{e.preventDefault();plain()})}
/* ---- barre ---- */
const top=$('.top'),bar=$('.bar'),resa=$('#reserver');let y0=scrollY;function onS(){const y=scrollY,e=hero.getBoundingClientRect().bottom;top.classList.toggle('on',e<70);top.classList.toggle('hide',e<0&&(y>y0+2||(top.classList.contains('hide')&&y>=y0-2)));y0=y;read();const r=resa.getBoundingClientRect();bar.classList.toggle('off',y<160||(r.top<innerHeight*.7&&r.bottom>innerHeight*.4))}addEventListener('scroll',onS,{passive:true});onS();
if(!still&&'IntersectionObserver'in window){root.classList.add('rr');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -7% 0px'});$$('.rv').forEach(e=>io.observe(e))}
/* ---- horaires, heure de Paris ---- */
const J=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'],M=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const MIDI=[735,900,'midi','12h15'],SOIR=[1170,1380,'soir','19h30'],HR={0:[MIDI,SOIR],1:[SOIR],2:[],3:[],4:[],5:[SOIR],6:[MIDI,SOIR]};
const paris=()=>{const o=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date()).map(p=>[p.type,+p.value]));return{d:new Date(Date.UTC(o.year,o.month-1,o.day)),m:(o.hour%24)*60+o.minute}};
function open(){const n=paris(),w=n.d.getUTCDay();let t='',ok=false;if(HR[w].some(r=>n.m>=r[0]&&n.m<r[1])){ok=true;t='Service en cours'}else for(let i=0;i<8;i++){const k=(w+i)%7,s=HR[k].find(r=>i||r[0]>n.m);if(s){t=`Prochain service : ${i===0?'aujourd’hui':i===1?'demain':J[k]} ${s[2]}, dès ${s[3]}`;break}}const e=$('#open');e.textContent=t;e.hidden=false;e.classList.toggle('ok',ok);$$('#hours tr').forEach(r=>r.classList.toggle('auj',r.dataset.d.split(' ').includes(String(w))))}open();setInterval(open,6e4);
/* ---- réservation par SMS ---- */
const S={d:null,h:null,a:2,e:0},days=$('#days'),hrs=$('#hrs'),send=$('#send'),sum=$('#sum'),n=paris(),FIN=Date.UTC(2027,5,30);let cur=0;const btn=(t,f)=>{const b=document.createElement('button');b.type='button';b.innerHTML=t;b.setAttribute('aria-pressed','false');b.onclick=()=>{$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===b));f();upd()};return b};
function more(){for(let k=0;k<8;cur++){const d=new Date(+n.d+cur*864e5);if(+d>FIN){$('#plus').hidden=true;return}const w=d.getUTCDay(),sl=HR[w].filter(r=>cur||r[0]>n.m+90);if(!sl.length)continue;k++;const b=btn(`${J[w].slice(0,3)}.<b>${d.getUTCDate()}</b>${M[d.getUTCMonth()].replace(/^(.{4}).{2,}$/,'$1.')}`,()=>{S.d=d;S.h=null;hrs.replaceChildren(...sl.map(r=>btn(`Le ${r[2]}, dès ${r[3]}`,()=>S.h=r)));if(sl.length===1){S.h=sl[0];hrs.firstChild.setAttribute('aria-pressed','true')}});b.setAttribute('aria-label',`${J[w]} ${d.getUTCDate()} ${M[d.getUTCMonth()]}`);days.append(b)}}more();$('#plus').onclick=more;
$$('.who button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;S[k]=cl(S[k]+ +b.dataset.v,k==='a'?1:0,20);$('#n'+k).textContent=S[k];upd()});$('#nom').oninput=$('#al').oninput=()=>upd();
function upd(){if(!S.d||!S.h){sum.textContent=S.d?'Midi ou soir ?':'';send.removeAttribute('href');send.setAttribute('aria-disabled','true');return}const j=`${J[S.d.getUTCDay()]} ${S.d.getUTCDate()} ${M[S.d.getUTCMonth()]} ${S.h[2]==='midi'?'à midi':'au soir'}`,p=`${S.a} adulte${S.a>1?'s':''}${S.e?` et ${S.e} enfant${S.e>1?'s':''}`:''}`,nm=$('#nom').value.trim(),al=$('#al').value.trim();sum.textContent=`${p}, ${j}`;send.href='sms:+33698538907?&body='+encodeURIComponent(`Bonjour, je souhaite réserver une table pour ${p}, ${j}${nm?', au nom de '+nm:''}.${al?' Allergies ou aliments à éviter : '+al+'.':''} Merci !`);send.setAttribute('aria-disabled','false')}upd();
})();
