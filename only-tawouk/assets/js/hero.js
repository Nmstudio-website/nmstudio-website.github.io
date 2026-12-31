/* Only Tawouk : le volet du food truck se lève, la lumière tombe sur les sandwichs */
window.SITE={tel:'+33613884884',max:9,hours:{0:[],1:[[690,870],[1080,1260]],2:[[690,870],[1080,1260]],3:[[690,870],[1080,1260]],4:[[690,870],[1080,1260]],5:[[690,870],[1080,1260]],6:[[690,900]]},
place:(W,H,ph,a)=>{const s=ph?Math.max(W*1.08,Math.min(W*1.62,H*.82)):Math.min(W*.71,H*1.12);return{s,x:ph?s*.49:W-s*.5,y:s*a*.5}},
fs:`vec4 ph(vec2 u){return (u.x<0.||u.x>1.||u.y>1.)?vec4(0.):texture2D(I,clamp(u,0.,1.));}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float t=clamp((T-.35)/2.5,0.,1.);float k=t*t*(3.-2.*t);
vec2 q=(f-C)/S;vec2 u=q/vec2(1.,A)+.5;vec4 d=ph(u);
float sh=0.;float j=h(f)*6.283,jj=h(f+7.3);for(int i=0;i<14;i++){float a=float(i)*2.4+j;vec2 o=vec2(cos(a),sin(a)*1.5)*.068*sqrt((float(i)+jj)/14.);sh+=ph(u-vec2(-.028,.062)+o).a;}sh/=14.;
float on=smoothstep(.0,.9,k);
vec3 G=vec3(.812,.137,.333);float w=length((f/R-vec2(.62,.30))*vec2(R.x/R.y,1.));vec3 bg=G*(1.13-.30*w)+vec3(.10,.05,.02)*smoothstep(.8,0.,w);bg*=1.-.50*sh;
float L=dot(d.rgb,vec3(.33))/max(d.a,.01);float sat=(max(d.r,max(d.g,d.b))-min(d.r,min(d.g,d.b)))/max(d.a,.01);
float foil=(1.-smoothstep(.10,.26,sat))*smoothstep(.10,.5,L)*smoothstep(.36,.52,u.x);
float b=u.x*.9+u.y*.7;float sw=exp(-pow((b-1.7+1.7*clamp((T-1.9)/2.1,0.,1.))/.13,2.))*step(1.9,T);
float tw=.5+.5*sin(T*1.1+n(u*vec2(60.,40.))*9.);
vec3 c=d.rgb*(1.03+.05*sin(b*5.-T*.3));c+=foil*d.a*(sw*.75+tw*.10)*vec3(1.,.95,.9);c+=d.rgb*sw*.14;
vec3 o=bg*(1.-d.a)+c;
float e=(1.06-1.32*k)*R.y;float y=f.y-e;
o*=mix(.30,1.,on)*(1.-.62*exp(-max(y,0.)/(R.y*.10))*(1.-smoothstep(.85,1.,k)));
o+=vec3(1.,.74,.42)*exp(-pow(y/(R.y*.16),2.))*.30*step(0.,y)*(1.-k);
float n1=(F>.5?15.:17.);float sl=fract((y/R.y)*n1);float lip=smoothstep(-R.y*.026,-R.y*.024,y);
vec3 m=vec3(.60,.082,.235)*(.72+.42*sin(sl*3.1416)+.16*smoothstep(.9,.97,sl)-.30*smoothstep(.12,.0,sl));m*=.93+.14*n(vec2(f.x*.006,floor((y/R.y)*n1)*3.));m=mix(m,vec3(.93,.90,.88)*(.8+.25*sin((y/R.y+.026)/.026*3.14)),lip);
m*=mix(.78,1.,on);float sS=step(y,0.);o=mix(o,m,sS);
o+=(h(f*.7+fract(T))-.5)/210.;gl_FragColor=vec4(o,1.);}`};
