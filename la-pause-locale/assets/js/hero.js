/* La Pause Locale : le sucre glace tombe comme la neige et recouvre la gaufre */
window.SITE={mask:'assets/img/gaufre-m.webp',place:(W,H,ph,A)=>{if(ph){const t=document.querySelector('.txt0').offsetTop,s=Math.min(W*1.42,(t-40)/A*1.12);return{s,x:W*.5-s*.0,y:t-s*A*.5+s*.015}}const s=Math.max(W*.86,H*.98/A*.86);return{s,x:W*.71,y:H*.985-s*A*.5}},
fs:`float grain(vec2 p,float k){vec2 i=floor(p);vec2 g=fract(p)-.5;float r=h(i+k);vec2 o=(vec2(h(i+k+3.),h(i+k+7.))-.5)*vec2(.7,.5);g-=o;return step(.52,r)*smoothstep(.5,.0,length(g*vec2(2.6,1.05)))*(.35+.65*h(i+k+11.));}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(f-C)/S;vec2 u=q/vec2(1.,A)+.5;vec3 fond=vec3(.026,.019,.015);
vec2 k=smoothstep(vec2(0.),vec2(.10,.10),u)*smoothstep(vec2(0.),vec2(.10,.004),1.-u);float bo=k.x*k.y;
vec3 d=texture2D(I,clamp(u,.001,.999)).rgb;float m=texture2D(M,clamp(u,.001,.999)).r*bo;
float mx=max(d.r,max(d.g,d.b)),mi=min(d.r,min(d.g,d.b));float sa=(mx-mi)/(mx+.001);float lu=dot(d,vec3(.3,.55,.15));
float su=smoothstep(.70,.36,sa)*smoothstep(.10,.34,lu);
float g1=n(u*vec2(330.,186.)),g2=fb(u*vec2(16.,9.));float pr=smoothstep(1.0,6.6,T);float seuil=pr*1.55-.14-u.y*.16;float po=smoothstep(-.06,.10,seuil-(.55*g1+.45*g2));
float cr=.80+.34*fb(u*vec2(34.,19.))-.16*g1;vec3 dore=mix(vec3(.60,.27,.07),vec3(.93,.60,.25),smoothstep(.25,.95,lu*cr))*(.42+.62*lu)*cr;
vec3 nue=mix(d,dore,su);vec3 ga=mix(nue,d,mix(1.,po,su));
float le=smoothstep(.0,1.5,T);vec3 hors=d*mix(0.,po,1.)*(u.y<.42?.42:1.);hors=mix(d*po,d*po*.35,smoothstep(.46,.30,u.y))*smoothstep(1.,.93,u.y);
vec3 c=fond+mix(hors*bo,ga*bo,m)*(.25+.80*le);
c+=vec3(.95,.50,.18)*.055*exp(-pow(length((q-vec2(.05,.12))/vec2(.62,.36)),2.))*le;
float ra=smoothstep(.2,1.4,T)*mix(1.,.42,smoothstep(6.,9.,T));float ch=0.;
for(int i=0;i<4;i++){float a=float(i);float z=70.-a*13.;vec2 p=(f-vec2(C.x,0.))/R.y;p.x+=p.y*.10+sin(p.y*3.+T*.3+a)*.006;p=vec2(p.x*z,p.y*z*.30-T*(4.6+a*1.5));ch+=grain(p,a*19.)*(.34+.17*a);}
float co=exp(-pow((q.x+.02+.08*sin(T*.4))/(F>.5?.34:.36),2.));float so=mix(1.,smoothstep(.62,.40,u.y),m*.8)*smoothstep(1.05,.6,u.y);
c+=vec3(1.,.96,.88)*ch*co*ra*so*.62;
vec2 vp=vec2(q.x*4.,q.y*3.+T*.05);c+=vec3(1.,.95,.86)*pow(fb(vp+fb(vp+T*.08)),3.)*.16*co*ra;
c+=(h(f*.7+fract(T))-.5)/160.;gl_FragColor=vec4(c,1.);}`};
