/* Jassans Kebab Pide House : le gril rougit dans le noir, le tacos sort, puis il est coupé en deux */
window.SITE={wa:'33652087087',mask:'assets/img/grill.webp',hours:{0:[],1:[[690,870],[1050,1320]],2:[[690,870],[1050,1320]],3:[[690,870],[1050,1320]],4:[[690,870],[1050,1320]],5:[[690,870],[1050,1350]],6:[[690,870],[1050,1350]]},
place:(W,H,ph,A)=>{if(ph){const t=document.querySelector('.txt0').offsetTop,s=Math.min(W*1.5,(t-86)/A*1.04);return{s,x:W*.0+s*.5,y:78+(t-78)*.5}}const s=Math.min(W*.66,H*1.32);return{s,x:W-s*.462,y:H*.47}},
fs:`vec2 uv(vec2 p){return vec2(p.x+.5,p.y/A+.5);}
float inb(vec2 u){return step(0.,u.x)*step(0.,u.y)*step(u.y,1.);}
vec3 mk(vec2 p){vec2 u=uv(p);u.x=min(u.x,.998);return texture2D(M,u).rgb*inb(u);}
vec4 im(vec2 p){vec2 u=uv(p);u.x=min(u.x,.999);return texture2D(I,u)*inb(u);}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(f-C)/S;vec2 g=f/R;
float feu=smoothstep(.15,1.3,T)*(1.-smoothstep(1.75,3.4,T));float jour=smoothstep(1.35,2.5,T);
float k=clamp((T-2.55)/.75,0.,1.);float e=1.-pow(1.-k,3.);float gap=.036*(1.-e)-.010*sin(k*3.1416)*e;
vec2 dt=vec2(fb(q*9.+vec2(0.,T*1.6))-.5,fb(q*9.+vec2(7.,T*1.4))-.5)*.010*feu;
vec2 sec=vec2(0.,.012*exp(-pow((T-2.58)*16.,2.)));
vec2 pl=q+dt-vec2(gap,0.)-sec,pr=q+dt+vec2(gap,0.)-sec;
vec3 ml=mk(pl),mr=mk(pr);vec4 il=im(pl),ir=im(pr);float al=ml.r,ar=mr.b;
vec3 dark=vec3(.055,.018,.012);float d=length((q-vec2(.02,-.02))*vec2(1.05,1.5));
vec3 red=mix(vec3(.80,.17,.075),vec3(.47,.055,.030),smoothstep(.05,.85,d));
vec3 c=mix(dark+vec3(.30,.05,.01)*feu*exp(-d*d*6.),red,jour);
float sh=0.;for(int i=0;i<9;i++){float a=float(i)*.698;vec2 o=vec2(cos(a),sin(a)*.6)*(.014+.026*fract(float(i)*.38));vec2 z=vec2(.006,-.034)+o;sh+=max(mk(pl+z).r,mk(pr+z).b);}
c*=1.-.62*jour*sh/9.;
float fr=smoothstep(-.6,.0,T*.62-.55-q.x*.55+.35*(fb(q*7.)-.5));
vec3 cool=mix(vec3(.9,.10,.01),vec3(1.,.50,.10),clamp(feu*(.35+.9*fb(q*16.+T*.9)),0.,1.));
float side=smoothstep(-.10,.06,q.y+.02);
for(int i=0;i<2;i++){bool L=i==1;vec3 m=L?ml:mr;vec4 v=L?il:ir;float a=L?al:ar;if(a<.01)continue;vec3 b=v.rgb/max(v.a,.02);
vec3 lit=b*mix(vec3(.10,.035,.02),vec3(1.14,1.08,1.0),jour);lit+=b*vec3(1.,.32,.08)*feu*.38*(1.-side*.5);
float hot=m.g*fr*feu;lit=mix(lit,lit*.5+cool*1.15,hot);lit+=vec3(1.,.35,.05)*hot*hot*.35;
float ray=exp(-pow((q.x-q.y*.35+.95-(T-3.1)*1.2)*6.,2.))*step(3.1,T);lit*=1.+.28*ray;
c=mix(c,lit,a*min(v.a*1.02,1.));}
float hal=0.;for(int i=0;i<6;i++){float a=float(i)*1.047;vec2 o=vec2(cos(a),sin(a))*.016;hal+=max(mk(pl+o).g,mk(pr+o).g);}
c+=vec3(1.,.26,.04)*hal/6.*fr*feu*.34;
float gx=(q.x+.045-.10*(q.y+.02));float lame=exp(-pow(gx*210.,2.))*smoothstep(2.44,2.5,T)*(1.-smoothstep(2.56,2.78,T))*smoothstep(-.34,-.26,q.y)*(1.-smoothstep(-.34+.62*clamp((T-2.44)/.13,0.,1.),-.30+.62*clamp((T-2.44)/.13,0.,1.),q.y));
c+=vec3(1.,.93,.82)*lame*1.5;
float w=.055+.36*clamp(.10-q.y,0.,.7);vec2 vp=vec2((q.x+.05)*7.+sin(q.y*9.+T*.7)*.25,q.y*5.+T*.55);float va=fb(vp+1.6*fb(vp*.8-vec2(0.,T*.25)));
float vx=exp(-pow((q.x+.05+.05*sin(T*.5+q.y*4.))/w,2.));float vy=smoothstep(.12,.0,q.y)*smoothstep(-.52,-.06,q.y);
float burst=smoothstep(2.55,2.9,T)*(1.-.62*smoothstep(3.6,6.,T));c+=vec3(1.,.93,.86)*smoothstep(.36,.95,va)*vx*vy*.85*burst;
vec2 sq=vec2(q.x*5.,q.y*4.+T*.5);c+=vec3(1.,.5,.25)*smoothstep(.5,.95,fb(sq+fb(sq)))*exp(-d*d*5.)*.10*feu;
float sc=S*.05;vec2 ce=vec2(f.x/sc,f.y/sc+T*1.7);vec2 id=floor(ce);float r=h(id);if(r>.86){vec2 o=fract(ce)-.5-vec2(.3*sin(T*2.+r*40.),.25*cos(r*90.));c+=vec3(1.,.42,.08)*smoothstep(.07,.0,length(o))*feu*exp(-d*1.4)*(.5+.5*sin(T*9.+r*60.));}
c+=(h(f*.7+fract(T))-.5)/190.;gl_FragColor=vec4(c,1.);}`};
