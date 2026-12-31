/* Nasip: la bruma della valle kirghisa diventa il vapore dei manty */
window.SITE={mask:'assets/img/valle.webp',place:(W,H,ph,A)=>{if(ph){const t=document.querySelector('.txt0').offsetTop,s=Math.max(W*1.04,(t+70)/A);return{s,x:W*.5,y:Math.min((t+70)-s*A*.5,s*A*.5)}}const s=Math.max(W*.60,H/A);return{s,x:W-s*.5+W*.02,y:H*.5}},
fs:`void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(f-C)/S;vec2 u=q/vec2(1.,A)+.5;vec2 g=f/R;vec3 pru=vec3(.150,.050,.128);
float ar=R.x/R.y,BA=2.12;vec2 b=(g-.5)*vec2(min(1.,ar/BA),min(1.,BA/ar))/(1.10+.07*T*exp(-T*.05))+vec2(.5,.52);vec3 v=texture2D(M,clamp(b,.001,.999)).rgb;float l=dot(v,vec3(.3,.55,.15));v=mix(v,mix(vec3(.17,.06,.17),vec3(1.,.74,.60),l),.62);v*=mix(.55,1.05,smoothstep(.0,.55,g.x+(F>.5?.5:0.)));v*=mix(1.,.55,smoothstep(.45,1.,g.y));
float re=smoothstep(2.2,5.2,T);vec2 w=u;w.y+=(fb(u*vec2(5.,4.)-vec2(0.,T*.5))-.5)*.006*re;w=(w-.5)*(1.+.10*(1.-smoothstep(2.,7.,T)))+.5;vec3 d=texture2D(I,clamp(w,.001,.999)).rgb;d=pow(d,vec3(.94))*1.04;
float ma=F>.5?smoothstep(1.02,.70,g.y*R.y/(C.y+S*A*.5)):smoothstep(.0,.42,u.x+.10*(fb(u*3.+T*.04)-.5));d=mix(pru,d,ma);d*=mix(1.,.80,F>.5?smoothstep(.16,.0,g.y):smoothstep(.14,.0,g.y));
vec2 np=vec2(g.x*ar*1.5,g.y*1.9+T*.20);float n1=fb(np+fb(np*1.6+vec2(T*.10,T*.16))*1.5);
float in_=smoothstep(.2,2.7,T),out_=smoothstep(2.7,5.6,T);float so=smoothstep(1.15-in_*1.55,1.45-in_*1.05,g.y+n1*.55);so=max(so,in_*smoothstep(.0,1.,in_*1.2));float scop=smoothstep(-.12,.16,out_*1.25-n1-.12*(1.-g.x));float fog=clamp(so*in_,0.,1.)*(1.-scop);
vec3 c=mix(v,d,smoothstep(2.4,2.9,T));vec3 neb=mix(vec3(.60,.43,.53),vec3(.99,.86,.78),smoothstep(.25,.85,n1)*smoothstep(-.1,.75,g.x+(F>.5?.4:0.)));neb=mix(neb,vec3(.33,.18,.30),(F>.5?smoothstep(.50,.80,g.y):smoothstep(.55,.12,g.x))*.72);c=mix(c,neb,fog*.97);
vec2 vp=vec2(q.x*3.4,q.y*2.6+T*.22);float va=fb(vp+fb(vp*1.4+T*.07)*1.4);c=mix(c,vec3(1.,.95,.92),smoothstep(.46,.88,va)*re*ma*exp(-pow(length((q-vec2(.05,-.10))/vec2(.42,.5)),2.))*.42);
c+=(h(f*.7+fract(T))-.5)/200.;gl_FragColor=vec4(c,1.);}`};
