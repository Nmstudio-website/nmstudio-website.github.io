/* Le Bistrot Créole : le volet du hublot se lève, on passe à travers, on est arrivé */
window.SITE={tel:'+33628640854',max:20,mask:'assets/img/plage.webp',hours:{0:[[660,900]],1:[],2:[[660,840],[1140,1320]],3:[[660,840],[1140,1320]],4:[[660,840],[1140,1320]],5:[[660,840],[1140,1380]],6:[[660,840],[1140,1380]]},
place:(W,H,ph,A)=>{if(ph){const t=document.querySelector('.txt0').offsetTop,s=Math.min(W*1.02,(t-90)/A*.80);return{s,x:W*.5,y:t-s*A*.5-14}}const s=Math.min(W*.54,H*.62/A);return{s,x:W*.712,y:H*.665}},
fs:`float bx(vec2 p,vec2 b,float r){vec2 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
float palme(vec2 p){float s=0.;for(int i=0;i<7;i++){float a=float(i)*.42-1.15+sin(T*.55+float(i))*.035;vec2 d=vec2(cos(a),sin(a));float l=dot(p,d);float w=dot(p,vec2(-d.y,d.x))-l*l*.10;float fe=smoothstep(.0,.25,l)*smoothstep(1.7,1.1,l);float br=.5+.5*sin((l-abs(w)*1.5)*105.);float lar=.17*fe*(1.-l*.25);s=max(s,smoothstep(lar,lar*.55,abs(w))*fe*mix(.35,1.,br));}return s;}
vec3 scene(vec2 f){vec2 q=(f-C)/S;vec2 u=q/vec2(1.,A)+.5;float hz=(C.y-S*A*(F>.5?.27:.22))/R.y;vec2 g=f/R;float y=g.y/hz;float ar=R.x/(R.y*hz);float BA=1.304;vec2 b=vec2((g.x-.5)*min(1.,ar/BA)+.5,(y-1.)*min(1.,BA/ar)+1.);b.x+=sin(b.y*60.+T*1.2)*.0009*smoothstep(.88,.95,b.y);
vec3 mer=texture2D(M,clamp(vec2(b.x,b.y),.001,.999)).rgb;mer=pow(mer,vec3(.86))*1.05;float ec=smoothstep(.885,.915,b.y)*smoothstep(1.,.96,b.y);mer+=ec*pow(n(vec2(b.x*150.+T*.8,b.y*420.-T*.5)),7.)*.75;
float gau=F>.5?0.:smoothstep(.62,.05,g.x);mer=mix(mer,vec3(1.,.985,.93),max(gau*.74,smoothstep(F>.5?.20:.22,.02,g.y)*(F>.5?.78:.62)));
vec3 tb=mix(vec3(.985,.79,.30),vec3(.955,.66,.13),smoothstep(hz,1.05,g.y));tb+=(n(f/R.y*vec2(30.,420.))-.5)*.030;float bd=smoothstep(.010,.0,abs(g.y-hz-.005));tb+=bd*.12;
vec2 pp=(f-vec2(R.x*(F>.5?1.02:.98),R.y*hz-R.y*.02))/R.y*vec2(-1.,1.9);pp=mat2(.88,-.47,.47,.88)*pp;float om=palme(pp*1.45);tb*=1.-.15*om;
vec3 c=mix(mer,tb,smoothstep(hz-.0012,hz+.0012,g.y));
float sh=0.;float j=h(f)*6.283;for(int i=0;i<9;i++){float a=float(i)*2.4+j,r=sqrt((float(i)+.5)/9.);vec2 o=vec2(cos(a),sin(a))*r;vec2 e=(q-vec2(-.012,.050)+o*vec2(.035,.018))/vec2(.455,A*.40);sh+=smoothstep(1.03,.97,length(e));}sh/=9.;float co=smoothstep(1.12,.9,length((q-vec2(0.,.150))/vec2(.30,.105)));c*=1.-vec3(.42,.50,.55)*max(sh*.75,co*.8)*step(hz,g.y);
vec4 d=(u.x<0.||u.y<0.||u.x>1.||u.y>1.)?vec4(0.):texture2D(I,u);c=c*(1.-d.a)+d.rgb*(1.-.08*om);
vec2 vp=q*vec2(3.,2.2)+vec2(0.,T*.2);float va=fb(vp+fb(vp*1.3+T*.06)*1.3);c=mix(c,vec3(1.),smoothstep(.5,.85,va)*exp(-pow(length((q+vec2(0.,.16))/vec2(.32,.26)),2.))*.26);
return c;}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float mn=min(R.x,R.y);
float t=clamp((T-2.1)/2.1,0.,1.);float z=t*t*t;float zo=1.+z*z*9.+z*1.2;
vec2 hc=F>.5?vec2(R.x*.5,C.y-S*.10):vec2(C.x,R.y*.50);vec2 hb=(F>.5?vec2(R.x*.31,R.x*.43):vec2(R.y*.27,R.y*.375));hb*=zo;float ra=hb.x*.80;
float vol=smoothstep(.55,2.0,T);vol=vol*vol*(3.-2.*vol);float mv=1.06-.05*smoothstep(1.8,5.,T);
vec2 fz=hc+(f-hc)*mix(mv,1.,smoothstep(3.4,5.,T));
float d=bx(f-hc,hb,ra);float ep=mn*.020*zo;
vec3 c=scene(fz);
if(d>-ep*3.2){
 float in_=smoothstep(-ep*.0,-ep*3.2,d);
 vec2 no=normalize(f-hc);
 vec3 cab=vec3(.955,.935,.895);cab*=.80+.20*vol;float hal=exp(-max(d,0.)/(mn*.42*zo))*vol;cab+=vec3(.16,.115,.03)*hal;cab*=1.-.16*smoothstep(.3,1.1,length((f/R-.5)));
 float joint=bx(f-hc,hb*1.32,ra*1.32);cab-=.10*smoothstep(ep*.16,0.,abs(joint));cab+=.06*smoothstep(ep*.16,0.,abs(joint-ep*.22));cab*=1.-.05*smoothstep(0.,-ep*3.,joint);
 float ro=clamp(d/(ep*2.1),0.,1.);float bev=sin(ro*3.14159);vec3 bag=vec3(.93,.915,.885)*(.84+.20*bev*dot(no,vec2(-.5,-.8))+.10*bev);
 vec3 mur=mix(bag,cab,smoothstep(.96,1.02,ro));mur*=1.-.22*smoothstep(ep*3.6,ep*2.1,d)*step(1.,ro)*(.5+.5*dot(no,vec2(.4,.8)));
 float inn=smoothstep(0.,-ep*3.2,d);vec3 pro=vec3(.80,.78,.75)*(.62+.40*vol)*(1.-.35*inn+.30*vol*max(0.,no.y));
 vec3 vue=mix(pro,c,smoothstep(-ep*2.7,-ep*3.0,d));
 c=mix(vue,mur,smoothstep(-1.2,1.2,d));}
float bas=hc.y-hb.y+hb.y*2.*(1.-vol)*1.02;
if(vol<.999&&d<-ep*2.6&&f.y<bas){float rl=(f.y-bas)/(hb.y*2.);vec3 v=vec3(.90,.885,.855)*(.70+.12*sin(rl*150.)*.35+.10*vol);v+=vec3(.22,.15,.05)*exp(rl*22.)*step(.02,vol);float po=bx(f-vec2(hc.x,bas-hb.y*.10),vec2(hb.x*.26,hb.y*.022),hb.y*.022);v*=1.-.22*smoothstep(2.,-2.,po);c=v;}
float fl=exp(-pow((T-3.75)/.42,2.));c=mix(c,vec3(1.,.975,.88),fl*.55);
c+=(h(f*.7+fract(T))-.5)/220.;gl_FragColor=vec4(c,1.);}`};
