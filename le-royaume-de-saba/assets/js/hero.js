/* Le Royaume de Saba : le couvercle tressé tourne, se soulève, et découvre le plat à partager */
window.SITE={wa:'33768835377',max:16,last:1320,mask:'assets/img/couvercle.webp',hours:{0:[[720,1560]],1:[],2:[[960,1560]],3:[[960,1560]],4:[[960,1560]],5:[[960,1560]],6:[[720,1560]]},
place:(W,H,ph,A)=>{if(ph){const t=document.querySelector('.txt0').offsetTop,s=Math.min(W*.92,(t-78)/A);return{s,x:W*.5,y:68+(t-72)*.5}}const s=Math.min(W*.50,H*.86/A);return{s,x:W*.685,y:H*.525}},
fs:`vec4 lid(vec2 p,float a,float s){float c=cos(a),d=sin(a);p=mat2(c,-d,d,c)*p/s;vec2 u=p+.5;return(u.x<0.||u.y<0.||u.x>1.||u.y>1.)?vec4(0.):texture2D(M,u);}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(f-C)/S;vec2 u=q/vec2(1.,A)+.5;
vec4 d=(u.x<0.||u.y<0.||u.x>1.||u.y>1.)?vec4(0.):texture2D(I,u);
float t=clamp((T-.75)/3.1,0.,1.);float e=t*t*t*(t*(t*6.-15.)+10.);float up=sin(e*3.1416);
vec2 fin=F>.5?vec2(R.x*1.16,-R.y*.10):vec2(R.x*1.005,R.y*1.03);fin=(fin-C)/S;vec2 pos=mix(vec2(-.005,.02),fin,e)+vec2(.0,-.16*up);
float sc=mix(1.16,F>.5?.8:.66,e)*(1.+.24*up);float an=-.35*smoothstep(0.,.9,T)-3.4*e-T*.012;
float j=h(f)*6.283,j2=h(f+3.1);
float ps=0.,ls=0.;float hau=.03+.16*up;for(int i=0;i<10;i++){float a=float(i)*2.4+j,r=sqrt((float(i)+j2)/10.);vec2 o=vec2(cos(a),sin(a))*r;vec2 w=u-vec2(.008,.030)+o*.045;ps+=(w.x<0.||w.y<0.||w.x>1.||w.y>1.)?0.:texture2D(I,w).a;ls+=lid(q-pos-vec2(.10,.17)*(.12+up*1.1)+o*(.03+.16*up),an,sc).a;}ps*=.1;ls*=.1;
vec3 G=vec3(.055,.231,.192);float lu=smoothstep(.2,2.8,T);
float ha=exp(-pow(length(q-vec2(.05,-.02))/.78,2.));float ti=sin(f.y/R.y*420.+sin(f.x/R.x*300.)*.6)*.5+.5;
vec3 bg=G*(.62+.38*lu)+vec3(.10,.17,.10)*ha*lu;bg*=.985+.03*n(f/R.y*520.);
bg*=1.-.55*ps*(1.-d.a);
vec3 c=d.rgb*mix(.45,1.04,lu);c*=1.+vec3(.05,.03,-.01);
vec3 o=bg*(1.-d.a)+c;o*=1.-.62*ls*(1.-.35*e);
vec2 vp=q*vec2(3.,2.4)+vec2(0.,T*.22);float va=fb(vp+vec2(fb(vp*1.2+T*.07),0.)*1.4);va=smoothstep(.5,.85,va)*exp(-pow(length(q-vec2(-.05,-.05))/.42,2.))*smoothstep(1.8,3.,T)*(1.-smoothstep(5.,9.,T)*.55);o=mix(o,vec3(1.,.97,.92),va*.34);
vec4 l=lid(q-pos,an,sc);float sp=.92+.16*dot(normalize(q-pos+.0001),vec2(-.6,-.8));
o=o*(1.-l.a)+l.rgb*sp*mix(.86,1.04,lu);
o+=(h(f*.7+fract(T))-.5)/200.;gl_FragColor=vec4(o,1.);}`};
