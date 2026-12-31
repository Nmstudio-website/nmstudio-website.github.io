/* Mabrouk: il mare si ritira e lascia il pesce in tavola */
window.SITE={wa:'393404035349',max:20,last:1320,hours:{0:[[1170,1380]],1:[[1170,1380]],2:[[1170,1380]],3:[[1170,1380]],4:[[1170,1380]],5:[[1170,1380]],6:[[1170,1380]]},
place:(W,H,ph,A)=>{if(ph){const t=document.querySelector('.txt0').offsetTop,s=Math.min(W*1.34,(t-80)/A*.98);return{s,x:W*.5+Math.max(0,s-W)*.34,y:70+(t-76)*.52}}const s=Math.min(W*.60,H*1.25);return{s,x:W*.70,y:H*.48}},
fs:`vec3 scena(vec2 f){vec2 q=(f-C)/S;float r=-.07;q=mat2(cos(r),-sin(r),sin(r),cos(r))*q;vec2 u=q/vec2(1.,A)+.5;vec2 g=f/R;
vec3 c=mix(vec3(.800,.235,.150),vec3(.700,.165,.100),length(g-vec2(.65,.4)));c+=(n(f/R.y*vec2(260.,260.))-.5)*.022;c+=vec3(.12,.06,.03)*exp(-pow(length((g-vec2(.7,.25))/vec2(.5,.5)),2.));
float sh=0.;float j=h(f)*6.283;for(int i=0;i<9;i++){float a=float(i)*2.4+j,e=sqrt((float(i)+.5)/9.);vec2 o=vec2(cos(a),sin(a))*e*vec2(.040,.030);vec2 z=(q+vec2(.018,-.045)+o);sh+=(1.-smoothstep(-.012,.012,length(max(abs(z)-vec2(.5-A*.47,0.),0.))-A*.46));}sh/=9.;c*=1.-vec3(.50,.62,.62)*sh*.72;
vec4 d=(u.x<0.||u.y<0.||u.x>1.||u.y>1.)?vec4(0.):texture2D(I,u);return c*(1.-d.a)+d.rgb;}
float cau(vec2 p){float s=0.;for(int i=0;i<3;i++){float a=float(i);vec2 k=p*(1.+a*.55)+vec2(T*.22*(a-1.),T*.17);float w=abs(n(k+n(k*1.3+T*.3)*.9)-.5);s+=pow(1.-w*2.,14.);}return s;}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 g=f/R;float t=clamp((T-.5)/4.4,0.,1.);float e=t*t*(3.-2.*t);float x=f.x/R.y;
float amp=.020*(1.-.4*t);float lv=mix(-.09,1.16,e)+amp*sin(x*5.+T*2.1)+amp*.55*sin(x*11.-T*3.1)+.030*(n(vec2(x*3.,T*.9))-.5);float dy=g.y-lv;vec3 c;
if(dy>0.){vec2 p=f/R.y;vec2 rf=vec2(sin(p.y*22.+T*2.4)+sin(p.x*17.-T*1.7),cos(p.x*19.+T*2.0))*.0050*(1.+dy);vec3 s=scena(f+rf*R.y);float l=dot(s,vec3(.3,.55,.15));float pr=smoothstep(0.,.95,dy);
vec3 acq=mix(vec3(.05,.46,.55),vec3(.012,.13,.24),pr);c=mix(s*vec3(.20,.62,.70),acq,.50+.34*pr)+vec3(.02,.10,.12)*l;c+=vec3(.55,.95,.95)*cau(p*vec2(5.,7.)+vec2(0.,dy*2.))*.10*exp(-dy*2.0);
float ra=pow(n(vec2((p.x+p.y*.28)*7.+T*.12,T*.10)),2.2);c+=vec3(.35,.75,.78)*ra*.30*exp(-dy*2.4);}
else{c=scena(f);float ba=exp(dy*5.)*(1.-smoothstep(4.6,7.5,T));vec2 p=f/R.y;c*=1.-.20*ba;c+=pow(fb(p*vec2(90.,3.)-vec2(0.,T*.6)),5.)*ba*.9;}
float on=(n(vec2(x*46.,T*3.))-.5)*.010;float sp=smoothstep(.013,.0,abs(dy+on));float al=smoothstep(.055,.0,dy)*step(0.,dy);c+=vec3(.45,.85,.85)*al*.35;c=mix(c,vec3(.95,1.,.99),sp*(.55+.45*n(vec2(x*30.,T*4.)))*step(t,.999));
c+=(h(f*.7+fract(T))-.5)/220.;gl_FragColor=vec4(c,1.);}`};
