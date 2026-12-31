/* El Andalous : l'ombre du couvercle glisse, la lumière tombe sur le plat, la vapeur monte */
window.SITE={tel:'+33667386556',max:20,hours:{0:[],1:[],2:[[720,840]],3:[[720,840]],4:[[720,840]],5:[[720,840],[1170,1320]],6:[[720,840],[1170,1320]]},
place:(W,H,ph,a)=>{const s=ph?W*1.42:Math.min(H*1.07/a*.98,W*.78);return{s,x:ph?W*.5:W+Math.max(W*.14,s*.17)-s*.5,y:ph?Math.max(H+W*.1-s*a,(t=>t.offsetTop+t.offsetHeight+6)(document.querySelector('.txt0')))+s*a*.5:H*1.09-s*a*.5}},
fs:`void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float k=1.-pow(1.-clamp(T/3.6,0.,1.),3.);
vec2 q=(f-C)/S;float an=-.10*(1.-k);vec2 r=vec2(q.x*cos(an)-q.y*sin(an),q.x*sin(an)+q.y*cos(an))/(1.05-.05*k);vec2 u=r/vec2(1.,A)+.5;
vec4 d=(u.x<0.||u.y<0.||u.x>1.)?vec4(0.):texture2D(I,clamp(u,0.,1.));
vec3 G=vec3(.039,.353,.42);float w=length((f/R-vec2(.72,F>.5?.72:.42))*vec2(R.x/R.y,1.));vec3 bg=G*(1.16-.42*w);
float sh=smoothstep(.62,.40,length((r-vec2(-.015,.045))/vec2(1.,.84)));bg*=1.-.55*sh;
vec2 lid=vec2(1.25*k*k+.02,-.62*k*k);float cov=1.-smoothstep(.40,.56,length((r-lid)/vec2(1.,.84)));cov*=1.-smoothstep(.7,1.,k);
float sun=.5+.5*sin((r.x*.8+r.y*1.1)*3.2-1.1+T*.16);vec3 lit=d.rgb*(.93+.17*sun)*mix(vec3(1.),vec3(1.05,1.,.93),sun);
float edge=cov*(1.-cov)*4.;vec3 c=mix(lit,d.rgb*vec3(.10,.11,.14),cov*.95)+d.rgb*vec3(1.,.62,.25)*edge*.55*(1.-k);
vec3 o=bg*(1.-d.a)+c*mix(.35+.65*k,1.,k);
vec2 p=q*vec2(3.1,2.);p.y+=T*.17;p.x+=.35*sin(q.y*5.+T*.35);float v=fb(p*1.35+fb(p*1.1+T*.05));v=smoothstep(.50,.86,v);
float col=exp(-pow(q.x/.27,2.))*smoothstep(.22,-.08,q.y)*smoothstep(-.62,-.2,q.y);float burst=exp(-pow((T-1.7)/1.0,2.))*1.3;
o=mix(o,vec3(1.,.97,.92),clamp(v*col*(.34+burst)*smoothstep(.6,1.8,T),0.,.75));o+=(h(f*.7+fract(T))-.5)/200.;gl_FragColor=vec4(o,1.);}`};
