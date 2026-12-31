/* Sofram Grill : les braises se réveillent et leur lumière monte sur les brochettes */
window.SITE={tel:'+33749354800',max:50,mask:'assets/img/gril-m.webp',hours:{0:[[690,870],[1110,1350]],1:[],2:[[690,870],[1110,1350]],3:[[690,870],[1110,1350]],4:[[690,870],[1110,1350]],5:[[690,870],[1110,1350]],6:[[690,870],[1110,1350]]},
place:(W,H,ph,a)=>{const s=ph?Math.max(W*1.2,H*.66/a):Math.max(W*.64,H/a*1.02),h=s*a,c=ph?.43:.47;return{s,x:ph?W*.5:W-s*.5,y:ph?Math.min(h/2,H*.33+(.5-c)*h):Math.max(H-h/2,Math.min(h/2,H*.47+(.5-c)*h))}},
fs:`float spark(vec2 p,float sc,float sp){p.y+=T*sp;p.x+=.12*sin(p.y*3.+T);vec2 g=floor(p*sc),e=fract(p*sc)-.5;float a=h(g);vec2 o=(vec2(h(g+3.1),h(g+7.7))-.5)*.6;float d=length((e-o)*vec2(1.,.55));return step(.86,a)*smoothstep(.055,.0,d)*(.45+.55*sin(T*9.*a+a*40.));}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 u=(f-C)/vec2(S,S*A)+.5;float heat=smoothstep(.45,.9,u.y);
u+=vec2(sin(u.y*70.-T*4.),cos(u.x*60.+T*3.))*.0009*(1.-heat)*smoothstep(.15,.5,u.y);
vec3 N=vec3(.071,.043,.035);vec3 b=texture2D(I,clamp(u,0.,1.)).rgb;float m=texture2D(M,clamp(u,0.,1.)).r;
float wake=smoothstep(.15,1.5,T),rise=smoothstep(0.,1.,clamp((T-.8)/2.4,0.,1.));
float fl=.5+.5*fb(u*vec2(7.,9.)+vec2(T*.25,-T*.42));float breath=.86+.14*sin(T*1.7)+.08*sin(T*4.3+u.x*6.);
float front=1.02-1.25*rise;float lit=smoothstep(front-.02,front+.42,u.y);
vec3 c=b*mix(vec3(.045,.035,.035),vec3(1.)*(.90+.12*breath),lit);
c+=b*vec3(1.35,.52,.13)*lit*(1.-rise)*1.5;
c+=m*vec3(1.,.27,.05)*fl*breath*wake*1.35+m*m*vec3(1.,.72,.25)*pow(fl,3.)*wake*.75;
float gl=exp(-pow((u.y-.72)/.17,2.));c+=b*vec3(1.,.36,.08)*gl*fl*wake*.5;
vec2 q=vec2(u.x,u.y*A);float up=smoothstep(.78,.42,u.y);float sm=fb(vec2(q.x*2.6+.3*sin(q.y*3.+T*.3),q.y*2.+T*.22));c+=vec3(.55,.46,.42)*smoothstep(.45,.85,sm)*up*rise*.20;
float sk=spark(q,7.,.20)+spark(q+3.7,11.,.29)*.8+spark(q+9.1,16.,.36)*.6;float burst=1.+3.*exp(-pow((T-1.5)/.8,2.));c+=vec3(1.,.55,.16)*max(sk,0.)*smoothstep(.95,.62,u.y)*smoothstep(-.05,.35,u.y)*wake*min(burst,2.2);
if(F<.5){float e=smoothstep(-.02,.40,u.x);c=mix(N,c,e);if(u.x<0.)c=N;c+=vec3(.55,.15,.04)*exp(-length((f/R-vec2(.42,.86))*vec2(1.5,1.))*4.2)*.32*wake*breath;}
c=mix(N,c,smoothstep(1.,.88,u.y));if(u.y>1.||u.y<0.)c=N;c+=(h(f*.7+fract(T))-.5)/160.;gl_FragColor=vec4(c,1.);}`};
