/* Dodo Lab: si accende il neon, e i tacos escono dal buio */
window.SITE={wa:'393396207506',max:12,last:1410,mask:'assets/img/neon.webp',hours:{0:[[1140,1500]],1:[],2:[[1140,1500]],3:[[1140,1500]],4:[[1140,1500]],5:[[1140,1500]],6:[[1140,1500]]},
place:(W,H,ph,A)=>{if(ph){const t=document.querySelector('.txt0').offsetTop,s=Math.max(W*.98,(t-60)/A*1.08);return{s,x:W*.5,y:t+30-s*A*.5}}const s=Math.max(W*.52,H*.92/A);return{s,x:W-s*.5,y:H*1.04-s*A*.5+H*.02}},
fs:`float acc(float i){float d=.55+i*.17;float t=T-d;if(t<0.)return 0.;float k=step(t,.07)+step(.16,t)*step(t,.21)+step(.36,t);k=clamp(k,0.,1.);float vi=.93+.07*sin(T*47.+i*3.)*step(t,3.);if(i==2.)vi*=1.-.55*step(.972,n(vec2(T*5.,i)))*step(4.,T);return k*vi;}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(f-C)/S;vec2 u=q/vec2(1.,A)+.5;vec2 g=f/R;vec3 buio=vec3(.052,.026,.066);
float tot=(acc(0.)+acc(1.)+acc(2.)+acc(3.)+acc(4.))/5.;float pi=smoothstep(1.5,3.6,T);
vec2 nc=F>.5?vec2(R.x*.5,R.y*.165):vec2(C.x-S*.02,R.y*.205);float ns=F>.5?R.x*.90:S*.80;
float mu=n(vec2(g.x*R.x/R.y*9.,g.y*26.))*.5+n(f/R.y*60.)*.5;vec3 c=buio*(.85+.3*mu);vec2 dl=(f-nc)/ns;float al=exp(-pow(length(dl/vec2(.80,.52)),1.35));c+=vec3(1.,.16,.46)*al*.40*tot*(.65+.6*mu);
vec2 k=smoothstep(vec2(0.),vec2(.24,.30),u)*smoothstep(vec2(0.),vec2(F>.5?.10:.001,F>.5?.16:.02),1.-u);vec3 d=texture2D(I,clamp(u,.001,.999)).rgb;float l=dot(d,vec3(.3,.55,.15));
vec3 lu=mix(vec3(l)*vec3(1.15,.22,.62)*1.25*tot,d*1.12+d*vec3(.18,.0,.08)*tot,pi);float ri=smoothstep(.75,.0,u.y);lu+=l*vec3(1.,.14,.48)*ri*.55*tot;c=mix(c,max(c*.6,lu),k.x*k.y*smoothstep(.0,.22,l+.02+.35*smoothstep(.35,.7,u.y))*step(.001,tot+pi));
vec2 v=dl/vec2(1.,.3333)+.5;if(v.x>0.&&v.y>0.&&v.x<1.&&v.y<1.){float z=v.x+(v.y-.5)*0.;float w=.006;float o=mix(mix(mix(mix(acc(0.),acc(1.),smoothstep(.2016-w,.2016+w,z)),acc(2.),smoothstep(.396-w,.396+w,z)),acc(3.),smoothstep(.593-w,.593+w,z)),acc(4.),smoothstep(.782-w,.782+w,z));vec3 m=texture2D(M,v).rgb;float gl=max(m.g*.9,m.b*.75);c+=vec3(1.,.13,.45)*gl*o*.62;c=mix(c,mix(vec3(.20,.12,.18),vec3(1.,.88,.93),o),m.r*mix(.55,1.,o));}
vec2 vp=vec2(q.x*4.,q.y*3.+T*.20);float va=fb(vp+fb(vp*1.4+T*.07)*1.4);c+=vec3(1.,.55,.62)*smoothstep(.46,.9,va)*exp(-pow(length((q-vec2(.05,.05))/vec2(.32,.42)),2.))*.17*pi;
c+=(h(f*.7+fract(T))-.5)/170.;gl_FragColor=vec4(c,1.);}`};
