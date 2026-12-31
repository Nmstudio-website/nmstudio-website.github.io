/* Le Thé : la théière verse, le thé monte au bas de la page */
window.SITE={wa:'41794367718',max:8,last:1260,hours:{0:[],1:[[720,1320]],2:[[720,1320]],3:[[720,1320]],4:[[720,1320]],5:[[720,1320]],6:[[720,1320]]},
place:(W,H,ph,A)=>{if(ph){const s=Math.max(W*1.62,H*.60/A);return{s,x:W*.86-(.556-.5)*s,y:Math.max(s*A*.5-8,H*.42-(.70-.5)*A*s)}}const s=Math.max(W,H*1.04/A);return{s,x:s*.5,y:H*.5-H*.03}},
fs:`vec3 fond(vec2 u){vec3 a=texture2D(I,clamp(u,vec2(.002,.004),vec2(.998,.996))).rgb;return a;}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(f-C)/S;vec2 g=f/R;vec2 u=vec2(q.x+.5,q.y/A+.5);
vec2 v=u;float jet=.5545+.042*(1.-exp(-(u.y-.70)*9.));if(u.y>.702&&abs(u.x-jet)<.022)v.x+=.055;if(u.y>.985)v.y=.985-fract((u.y-.985)*.8)*.2,v.x=min(u.x+.05,.99);
vec3 c=fond(v);float hors=smoothstep(.90,1.0,u.y);c=mix(c,vec3(.075,.088,.080)+.03*(fb(q*9.)-.5),hors);
c=pow(c,vec3(.90))*vec3(1.05,1.03,.98);float lum=smoothstep(0.,1.1,T);c*=mix(.25,1.,lum);c+=vec3(.55,.30,.10)*.10*exp(-pow(length((g-vec2(mix(.30,.7,F),.45))*vec2(1.4,1.2)),2.)*2.);
float yb=.70+(T-.55)*(T-.55)*.55+(T-.55)*.18;float bout=T>.55?yb:0.;float coul=1.;
float niv=mix(1.06,mix(.885,.93,F),1.-pow(1.-clamp((T-1.05)/4.6,0.,1.),2.6));float xi=(jet-.5)*S+C.x;float yn=niv*R.y;float un=((yn-C.y)/S)/A+.5;float jx=.5545+.042*(1.-exp(-(un-.70)*9.));float dx=(f.x-((jx-.5)*S+C.x))/S;
float act=smoothstep(1.1,1.6,T);float ond=.0040*sin(abs(dx)*95.-T*8.)*exp(-abs(dx)*6.)*act+.0022*sin(dx*17.+T*1.3)+.0014*sin(dx*41.-T*1.9);float ys=yn+ond*S;
float wj=.0056*(1.-.34*smoothstep(.70,1.1,u.y))*(1.+.12*sin(u.y*150.-T*30.)*smoothstep(.72,.95,u.y));float dj=(u.x-jet-.0009*sin(u.y*60.-T*16.))/wj;
if(u.y>.695&&u.y<bout&&f.y<ys+2.&&abs(dj)<1.){float e=sqrt(1.-dj*dj);vec3 t=mix(vec3(.36,.15,.03),vec3(.90,.48,.12),e*.75+.25*n(vec2(dj*2.,u.y*40.-T*14.)));t+=vec3(1.,.90,.70)*(pow(max(0.,1.-abs(dj+.42)*3.4),2.)*.85+pow(max(0.,1.-abs(dj-.55)*5.),2.)*.35);c=mix(c,t,smoothstep(0.,.35,e)*.95);}
float p=(f.y-ys)/R.y;if(p>0.){vec2 w=vec2(q.x*7.+T*.10,p*18.);float ca=fb(w+fb(w*1.3-T*.14)*1.6);vec3 t=mix(vec3(.735,.380,.085),vec3(.520,.245,.050),smoothstep(0.,.16,p));t+=vec3(.42,.24,.07)*pow(ca,2.6)*smoothstep(.0,.02,p);t+=vec3(.50,.32,.12)*exp(-pow(dx*9.,2.))*exp(-p*16.)*act;
float bu=0.;for(int i=0;i<9;i++){float k=float(i);float z=fract(T*.55+h(vec2(k,2.)));vec2 b=vec2((h(vec2(k,5.))-.5)*.10*(1.+z),.095*(1.-z)*(.4+h(vec2(k,8.))));float r=length(vec2(dx,p*R.y/S)-b);float ra=.0025+.003*h(vec2(k,4.));bu+=smoothstep(ra,ra*.72,r)*smoothstep(ra*.45,ra*.9,r);}t+=vec3(1.,.85,.6)*bu*.55*act;c=t;}
float br=exp(-pow((f.y-ys)/(1.6+R.y*.0016),2.));c+=vec3(1.,.80,.48)*br*.55*step(ys,R.y);
vec2 vp=vec2(q.x*6.,q.y*4.+T*.17);float va=fb(vp+fb(vp*1.4+T*.05)*1.4);float dv=(ys-f.y)/S;c+=vec3(.95,.88,.78)*smoothstep(.50,.92,va)*smoothstep(0.,.02,dv)*exp(-dv*7.)*exp(-pow(dx*3.4,2.))*.26*smoothstep(2.2,4.4,T);
c+=(h(f*.7+fract(T))-.5)/200.;gl_FragColor=vec4(c,1.);}`};
