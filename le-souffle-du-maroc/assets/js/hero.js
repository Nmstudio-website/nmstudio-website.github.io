/* Le Souffle du Maroc : on soulève le couvercle, la vapeur sort, un souffle la chasse */
window.SITE={tel:'+33774476342',max:16,hours:{0:[[720,900]],1:[],2:[[720,870],[1140,1350]],3:[[720,870],[1140,1350]],4:[[720,870],[1140,1350]],5:[[720,870],[1140,1350]],6:[[720,870],[1140,1380]]},
place:(W,H,ph,A)=>{if(ph){const t=document.querySelector('.txt0').offsetTop,s=Math.max(W/.60,(t+16)/A);return{s,x:W*.5+s*(.5-.545),y:s*A*.5}}const s=Math.max(W*.90,H*1.02/A);return{s,x:W-s*.5+W*.045,y:H-s*A*.5+(s*A-H)*.5}},
fs:`void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(f-C)/S;vec2 u=q/vec2(1.,A)+.5;
vec3 V=vec3(.169,.102,.333);vec3 d=texture2D(I,clamp(u,0.,1.)).rgb;
float g=(1.-exp(-max(T-1.7,0.)*.95))*1.5;
vec2 p=q*vec2(2.6,2.3);p.x-=g*1.9+T*.02;p.y+=T*.15;p.x+=.25*sin(q.y*6.+T*.5);
float v=fb(p*1.25+vec2(fb(p*1.05+T*.07),fb(p*1.05+9.-T*.05))*1.15);
float nap=exp(-pow(length((q-vec2(.045,.05))/vec2(.42,.30)),2.));
float grow=smoothstep(.0,1.5,T);float fr=smoothstep(-.18,.30,u.x+.22-g*1.05+.25*(v-.5));
float dens=nap*grow*fr*(.62+.75*smoothstep(.30,.72,v));
float fil=smoothstep(.52,.82,v)*exp(-pow((q.x-.05)/.20,2.))*smoothstep(.16,-.02,q.y)*smoothstep(-.33,-.10,q.y)*.34*smoothstep(2.6,4.6,T);
float li=smoothstep(.6,3.4,T);vec3 c=d*mix(.52,1.04,li);
c=mix(c,vec3(1.,.95,.90)*mix(.74,1.,li),clamp(dens*.97+fil,0.,.96));
float x=F>.5?smoothstep(0.,.20*R.y,C.y+S*A*.5-f.y):smoothstep(.0,.30,u.x+.02);
float bas=F>.5?1.:1.-.30*smoothstep(.55,1.,f.y/R.y)*smoothstep(.6,.2,f.x/R.x);
vec3 o=mix(V,c*bas,x);o*=1.-.38*smoothstep(.17*R.y,0.,f.y);
o+=(h(f*.7+fract(T))-.5)/200.;gl_FragColor=vec4(o,1.);}`};
