/* Asya : la porte du four s'ouvre, la lumière du feu gagne la table */
window.SITE={tel:'+33632358909',max:9,hours:{0:[],1:[[660,1380]],2:[[660,1380]],3:[[660,1380]],4:[[660,1380]],5:[[660,1380]],6:[[660,1380]]},
place:(W,H,ph,A)=>{if(ph){const t=document.querySelector('.txt0').offsetTop,s=Math.min(W*1.0,(t-80)/A);return{s,x:W*.5,y:62+(t-62)*.5-2}}const s=Math.min(W*.565,H*1.10);return{s,x:W-s*.5-W*.022,y:H*.545}},
fs:`void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(f-C)/S;vec2 u=q/vec2(1.,A)+.5;
vec4 d=(u.x<0.||u.y<0.||u.x>1.||u.y>1.)?vec4(0.):texture2D(I,u);vec2 us=u-vec2(.012,.030);
float sh=0.;float j=h(f)*6.283,jj=h(f+7.3);for(int i=0;i<12;i++){float a=float(i)*2.4+j;vec2 w=us+vec2(cos(a),sin(a)*1.2)*.036*sqrt((float(i)+jj)/12.);sh+=(w.x<0.||w.y<0.||w.x>1.||w.y>1.)?0.:texture2D(I,w).a;}sh/=12.;
float t=clamp((T-.35)/2.6,0.,1.);float k=t*t*(3.-2.*t);float day=smoothstep(1.7,4.2,T);
vec2 P=vec2(.62,-.62);vec2 r=q-P;float an=abs(atan(r.x+r.y*.95,r.y-r.x*.95));float w=.03+1.35*k;
float fl=.93+.07*sin(T*9.+sin(T*5.3)*2.)*(1.-.75*day);float L=smoothstep(w+.05+.10*k,w-.03,an)*fl;float ed=exp(-pow((an-w)/.06,2.))*(1.-day);
float far=1.-.30*smoothstep(.4,1.9,length(r));
float tx=n(f/S*380.)*.5+n(f/S*820.)*.5;vec3 G=vec3(.722,.808,.376)*(.95+.07*fb(f/S*3.)+.05*(tx-.5));
vec3 nu=vec3(.30,.33,.36),feu=vec3(1.18,.92,.60)*far,jour=vec3(1.,1.,.98);
vec3 lum=mix(mix(nu,feu,L),jour,day);vec3 bg=G*lum+G*vec3(.55,.18,.0)*ed*.5;bg*=1.-.52*sh*(1.-d.a);
vec3 lp=mix(mix(vec3(.22,.21,.25),vec3(1.22,.98,.76)*far,L),vec3(1.05,1.02,.98),day);
float sp=pow(dot(d.rgb,vec3(.33)),4.);vec3 c=d.rgb*lp+d.rgb*vec3(1.,.45,.1)*ed*.6+sp*.12*L*vec3(1.,.8,.5);
c*=1.+.05*sin(u.x*4.-u.y*3.-T*.45)*day;
vec3 o=bg*(1.-d.a)+c;o+=(h(f*.7+fract(T))-.5)/200.;gl_FragColor=vec4(o,1.);}`};
