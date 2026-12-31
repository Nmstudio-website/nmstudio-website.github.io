/* La Pignatta: l'impasto si stende, il pomodoro gira, la pizza si cuoce */
window.SITE={wa:'393347582188',max:12,hours:{0:[[1110,1320]],1:[[660,870],[1080,1350]],2:[[660,870],[1080,1350]],3:[[660,870],[1080,1350]],4:[[660,870],[1080,1350]],5:[[660,870],[1080,1350]],6:[[660,870],[1080,1350]]},
qta:a=>a>1?`${a} pizze`:'1 pizza',msg:(p,j,n)=>`Ciao, vorrei ordinare ${p} da asporto, ${j}${n?', a nome '+n:''}. Le pizze: `,
place:(W,H,ph)=>{if(ph){const t=document.querySelector('.txt0').offsetTop,s=Math.min(W*1.10,t-90);return{s,x:Math.max(W*.56,W-s*.5+s*.06),y:t-22-s*.5}}const s=Math.min(W*.56,H*.98);return{s,x:W*.735,y:H*.555}},
fs:`mat2 ro(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(f-C)/S;vec2 g=f/R;float ar=R.x/R.y;
vec3 c=mix(vec3(.985,.800,.745),vec3(.955,.715,.655),length(g-vec2(.3,.2)));c+=(n(f/R.y*300.)-.5)*.012;
float e=1.-pow(1.-clamp(T/5.0,0.,1.),3.);float st=smoothstep(.0,1.35,T);float gr=mix(.34,1.,1.-pow(1.-st,3.))+.018*sin(T*9.)*exp(-T*1.6);
float fa=0.;{vec2 p=q*vec2(1.,1.04);float d=length(p);float az=atan(p.y,p.x);float k=n(vec2(az*3.,2.))*.10+n(vec2(az*9.,7.))*.05;fa=smoothstep(.66+k,.44,d)*(.35+.65*fb(q*13.));fa+=smoothstep(.56,.80,fb(f/R.y*210.))*smoothstep(.86,.45,d)*.5;}c=mix(c,vec3(1.,.985,.955),clamp(fa,0.,1.)*.85*smoothstep(.0,.6,T));
float sh=0.;float j=h(f)*6.283;for(int i=0;i<8;i++){float a=float(i)*2.4+j,z=sqrt((float(i)+.5)/8.);sh+=smoothstep(.505*gr,.485*gr,length(q-vec2(-.012,.028)+vec2(cos(a),sin(a))*z*.030));}c*=1.-vec3(.34,.50,.52)*sh/8.;
vec2 p=ro(-3.4*(1.-e))*q/gr;vec2 u=p+.5;float rr=length(p);float az=atan(p.y,p.x);vec4 d=(u.x<0.||u.y<0.||u.x>1.||u.y>1.)?vec4(0.):texture2D(I,u);float a=d.a;vec3 fo=a>.01?d.rgb/a:vec3(0.);
float l=dot(fo,vec3(.3,.55,.15));float nn=fb(p*22.);float bordo=smoothstep(.40,.455,rr);
vec3 im=vec3(1.0,.915,.775)*(.86+.20*nn);im*=1.-.16*smoothstep(.36,.42,rr)*(1.-smoothstep(.42,.46,rr));im+=.05*bordo;im*=1.-.30*smoothstep(.465,.50,rr);im=mix(im,vec3(1.,.985,.95),smoothstep(.50,.80,fb(p*26.+5.))*.45);{vec2 lx=vec2(.012,.016);im*=1.+(fb(p*9.)-fb(p*9.+lx*9.))*1.1;}
float spi=az/6.283+.5;float so=smoothstep(1.2,2.9,T)*1.25;float fro=so*.46-.006+.012*sin(az*3.+T*4.)*smoothstep(.05,.4,so);float gir=.035*sin(rr*95.-az*1.-T*7.);float ro_=.395+.014*(n(vec2(az*4.,3.))-.5)*2.;float sa=smoothstep(.010,-.010,rr-min(fro,ro_)-.008*(nn-.5));vec3 pom=mix(vec3(.70,.075,.030),vec3(.90,.17,.07),nn)*(1.+gir*1.6*(1.-smoothstep(2.8,3.6,T)));pom+=pow(fb(p*46.),6.)*1.3;
vec3 cr=mix(im,pom,sa);
float ca=smoothstep(2.7,4.5,T);float cel=n(p*15.+3.);float to=smoothstep(-.03,.03,ca*1.12-cel);float ver=smoothstep(.0,.10,fo.g-fo.r);to=mix(to,smoothstep(3.6,4.1,T-.5*cel),ver);
float co=smoothstep(3.0,5.2,T);vec3 bi=mix(im*vec3(1.,.97,.9),fo,co);cr=mix(mix(cr,fo,to*(1.-bordo)),mix(cr,bi,1.),bordo);
c=c*(1.-a)+cr*a;float cal=smoothstep(3.,4.2,T)*(1.-smoothstep(4.8,6.8,T));c+=vec3(.30,.10,.0)*cal*a*.32;
vec2 vp=vec2(q.x*4.,q.y*3.2+T*.24);float va=fb(vp+fb(vp*1.4+T*.07)*1.4);c=mix(c,vec3(1.),smoothstep(.48,.86,va)*exp(-pow(length((q+vec2(0.,.12))/vec2(.34,.36)),2.))*.34*smoothstep(4.,6.,T));
c+=(h(f*.7+fract(T))-.5)/230.;gl_FragColor=vec4(c,1.);}`};
