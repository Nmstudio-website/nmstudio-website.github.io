/* La Médina : la vitre est givrée, la chaleur du couscous fait fondre la glace */
window.SITE={wa:'33682317473',max:20,hours:{0:[],1:[],2:[[720,810],[1140,1290]],3:[[720,810],[1140,1290]],4:[[720,810]],5:[[720,810],[1140,1290]],6:[[720,810],[1140,1290]]},
place:(W,H,ph,A)=>{if(ph){const t=document.querySelector('.txt0').offsetTop,s=Math.min(W*1.30,(t-58)/A*1.10);return{s,x:W*.5-s*.005,y:60+(t-60)*.5}}const s=Math.min(W*.80,H*1.0/A);return{s,x:W*.70,y:H*.535}},
fs:`vec3 pl(vec2 u){vec3 d=texture2D(I,clamp(u,.002,.998)).rgb;vec2 e=smoothstep(vec2(0.),vec2(.05),u)*smoothstep(vec2(0.),vec2(.05),1.-u);return mix(vec3(1.),clamp(d*1.02,0.,1.),e.x*e.y);}
float rid(vec2 p){float a=.55,s=0.;mat2 m=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){float v=1.-abs(2.*n(p)-1.);s+=a*v*v;p=m*p*2.1+7.;a*=.5;}return s;}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(f-C)/S;vec2 u=q/vec2(1.,A)+.5;vec2 g=f/R.y;
vec3 N=vec3(.945,.957,.976);float jour=smoothstep(1.2,4.2,T);
float big=fb(g*3.2),cr=rid(g*5.+fb(g*2.)*2.2),fin=rid(g*17.);
float dist=length(q*vec2(1.,1.12))+.20*(big-.5)+.07*(cr-.6);
float ray=mix(.05,F>.5?2.2:2.1,smoothstep(.5,5.4,T)*smoothstep(.2,3.2,T));
float gel=smoothstep(ray-.13,ray+.05,dist);float bord=exp(-pow((dist-ray+.10)/.035,2.))*step(.4,T)*(1.-smoothstep(4.,5.4,T));
vec2 dx=vec2(fin-.5,cr-.55)*.045*gel+vec2(n(f/S*120.)-.5,n(f/S*120.+40.)-.5)*.03*gel;
vec3 net=pl(u+dx+bord*.012*normalize(q+.0001));
vec3 fl=(pl(u+dx+vec2(.02,.0))+pl(u+dx-vec2(.02,.0))+pl(u+dx+vec2(0.,.03))+pl(u+dx-vec2(0.,.03)))*.25;
vec3 so=mix(vec3(.80,.89,1.),vec3(1.05,1.0,.94),jour);
vec3 c=N*net*mix(so,vec3(1.),jour*jour);
float gla=clamp(.42+.50*cr+.28*fin,0.,1.);vec3 glace=mix(vec3(.50,.66,.86),vec3(.93,.97,1.),gla);
vec3 givre=mix(fl*vec3(.72,.86,1.05),glace,.52+.26*cr)+pow(fin*cr,3.)*.35;
c=mix(c,givre,gel*.97);c+=bord*vec3(.30,.24,.14)*(.5+cr);
float nz=0.;for(int i=0;i<4;i++){float k=float(i);float sc=9.+k*7.;vec2 p=g*sc;p.y-=T*(2.1-k*.28);p.x+=sin(T*.5+k*2.+p.y*.35)*.5+k*3.7;vec2 id=floor(p);float r=h(id+k*11.);vec2 o=fract(p)-.5-(vec2(h(id+3.),h(id+8.))-.5)*.6;nz+=step(.72,r)*smoothstep(.16-.02*k,.02,length(o))*(.95-.16*k);}
float hors=smoothstep(.36,.52,length(q*vec2(1.,1.1)));
c=mix(c,vec3(1.),nz*mix(.85,.75*hors,jour)*(1.-smoothstep(9.,16.,T)*.35));
c*=1.-.05*smoothstep(.5,1.2,length((f/R-.5)*vec2(1.,1.)));
c+=(h(f*.7+fract(T))-.5)/220.;gl_FragColor=vec4(c,1.);}`};
