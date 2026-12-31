/* Le Timgad : le soleil passe sous les arcades et vient se poser sur l'assiette */
window.SITE={tel:'+33665384269',max:16,hours:{0:[[660,1200]],1:[],2:[[660,1200]],3:[[660,1200]],4:[[660,1200]],5:[[660,1200]],6:[[660,1200]]},
place:(W,H,ph)=>{if(ph){const t=document.querySelector('.txt0').offsetTop,s=Math.min(W*1.04,t-78);return{s,x:W*.5,y:60+s*.5}}const s=Math.min(H*.93,W*.52);return{s,x:W-s*.5-W*.025,y:H*.54}},
fs:`float arc(vec2 p,float b){p.x=mod(p.x+.62,1.24)-.62;float d=p.y>0.?length(vec2(p.x,p.y*.92))-.44:abs(p.x)-.44;return smoothstep(b,-b,d);}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float t=clamp((T-.25)/3.6,0.,1.);float k=1.-pow(1.-t,3.);
vec2 q=(f-C)/S;vec2 u=q+.5;vec4 d=(u.x<0.||u.y<0.||u.x>1.||u.y>1.)?vec4(0.):texture2D(I,u);
float dr=-1.9*(1.-k)+T*.0016;vec2 g=q*1.18;g.x+=g.y*.34;vec2 a=vec2(g.x-dr+.02,-g.y+.13);float b=mix(.10,.028,k);
float L=arc(a,b+.02*max(0.,-a.y));L*=smoothstep(-2.4,-.2,a.y+.6);
vec2 a2=a-vec2(.05,-.035);float Lp=arc(a2,b);
float gr=n(f/S*420.)*.5+n(f/S*900.)*.5;float pl=fb(f/S*3.2);vec3 mur=vec3(.945,.655,.235)*(.93+.10*pl+.07*(gr-.5));
vec3 om=vec3(.80,.755,.74),so=vec3(1.05,1.02,.96);
float sh=smoothstep(.56,.40,length(q-vec2(.035,.052)));float ct=smoothstep(.515,.475,length(q-vec2(.010,.016)));
vec3 bg=mur*mix(om,so,L);bg*=1.-(.50*sh*(.45+.55*L)+.25*ct)*(1.-d.a);
float br=dot(d.rgb,vec3(.33));vec3 c=d.rgb*mix(vec3(.60,.56,.60),vec3(1.10,1.06,.98),Lp);c+=pow(br,5.)*.10*Lp;
float ed=4.*Lp*(1.-Lp)*(1.-k);c+=d.rgb*vec3(1.,.5,.12)*ed*.5;bg+=mur*vec3(.5,.22,.0)*4.*L*(1.-L)*(1.-k)*.6;
vec3 o=bg*(1.-d.a)+c;o*=mix(.72,1.,smoothstep(0.,.7,k));o+=(h(f*.7+fract(T))-.5)/200.;gl_FragColor=vec4(o,1.);}`};
