/* Kumpir : la pomme de terre s'ouvre, la garniture tombe dedans */
window.SITE={wa:'352661421030',max:15,mask:'assets/img/garniture.webp',hours:{0:[],1:[[690,1050]],2:[[690,1050]],3:[],4:[[690,1050]],5:[[690,1050]],6:[[720,1050]]},
qta:a=>a>1?`${a} kumpirs`:'1 kumpir',msg:(p,j,n)=>`Bonjour, je voudrais commander ${p} à emporter, ${j}${n?', au nom de '+n:''}. Mes garnitures : `,
place:(W,H,ph,A)=>{if(ph){const t=document.querySelector('.txt0').offsetTop,s=Math.min(W*1.13,(t-84)/A);return{s,x:W*.55,y:t-8-s*A*.5}}const s=Math.min(W*.57,H*1.12);return{s,x:W*.70,y:H*.58}},
fs:`vec4 pt(vec2 u){return (u.x<0.||u.y<0.||u.x>1.||u.y>1.)?vec4(0.):texture2D(I,u);}
float grp(vec2 u){vec2 b=u*vec2(9.,6.)+vec2(n(u*17.),n(u*17.+9.))*.7;vec2 i=floor(b);return floor(h(i+3.)*3.)+3.*step(u.y,.27+.05*sin(u.x*11.));}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(f-C)/S;vec2 g=f/R;
vec3 c=mix(vec3(1.,.875,.440),vec3(1.,.800,.290),length(g-vec2(.55,.35)));c+=(n(f/R.y*280.)-.5)*.010;
float st=clamp(T/.75,0.,1.);float pop=1.-pow(1.-st,3.);float w=T-.75;float sq=w>0.?0.:0.;
for(int i=0;i<6;i++){float z=T-(1.55+float(i)*.27);if(z>0.)sq+=.012*exp(-z*8.)*cos(z*26.);}
vec2 p=q;p.y+=(1.-pop)*.0;p/=mix(.80,1.,pop);p.y=(p.y-A*.5)/(1.-sq)+A*.5;p.x/=1.+sq*.6;
float sh=0.;for(int i=0;i<5;i++){float k=float(i);sh+=smoothstep(1.06,.62-k*.05,length((q-vec2(-.01,A*.455))/vec2(.46+k*.012,.050+k*.011)))*.2;}c*=1.-vec3(.32,.46,.62)*sh*pop;
vec2 u=vec2(p.x+.5,p.y/A+.5);vec4 d=pt(u);float al=d.a;vec3 v=al>.01?d.rgb/al:vec3(0.);float m=texture2D(M,clamp(u,0.,1.)).r;
float bas=al*(1.-m);vec3 o=v;
float top_=.31-.10*sqrt(max(0.,1.-pow((u.x-.475)/.43,2.)))+.018*(fb(u*vec2(16.,9.))-.5);float puree=smoothstep(top_,top_+.012,u.y)*smoothstep(.045,.075,u.x)*smoothstep(.915,.885,u.x)*max(m,1.-al*1.)*step(u.y,.55)*max(al,smoothstep(.0,.2,m)*smoothstep(.60,.40,u.y));puree*=step(.02,al)>0.?1.:0.;
float mn=fb(u*vec2(13.,9.)),mz=fb(u*vec2(13.,9.)+vec2(.30,.40));vec3 pu=vec3(1.,.925,.690)*(1.+(mn-mz)*.42);pu*=1.-vec3(.10,.18,.34)*smoothstep(.30,.50,u.y);pu=mix(pu,vec3(1.,.83,.30),smoothstep(.52,.64,fb(u*vec2(6.,4.)+4.))*.55);pu*=.80+.20*smoothstep(top_,top_+.055,u.y);
vec3 r=c;r=mix(r,pu,puree*pop);r=mix(r,o,bas*pop);
for(int i=0;i<6;i++){float k=float(i);float t0=1.02+k*.27;float e=clamp((T-t0)/.55,0.,1.);float y=(1.-e*e)*-1.05;if(e<=0.)continue;vec2 uu=vec2(u.x+(1.-e)*.05*sin(k*2.+u.x*3.),u.y-y);vec4 dd=pt(uu);if(dd.a>.01&&uu.y<.75){float mm=texture2D(M,uu).r;float gg=grp(uu);float w=abs(gg-k)<.5?1.:0.;r=mix(r,dd.rgb/dd.a,w*mm*dd.a);}}
float fin=smoothstep(3.0,3.35,T);r=mix(r,mix(c,v,al),fin);
float ray=exp(-pow((q.x+q.y*.6+.9-(T-3.4)*.9)*4.5,2.))*step(3.4,T);r*=1.+.13*ray*al;
vec2 vp=vec2(q.x*3.6,q.y*2.6+T*.20);float va=fb(vp+fb(vp*1.4+T*.06)*1.4);r=mix(r,vec3(1.,.99,.95),smoothstep(.46,.88,va)*exp(-pow(length((q+vec2(0.,A*.40))/vec2(.30,.20)),2.))*.55*smoothstep(3.2,5.,T));
r+=(h(f*.7+fract(T))-.5)/230.;gl_FragColor=vec4(r,1.);}`};
