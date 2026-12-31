/* Karamanli : les trois résistances du grill s'allument et éclairent la broche */
window.SITE={tel:'+33766316804',max:9,hours:{0:[],1:[[690,1380]],2:[[690,1380]],3:[[690,1380]],4:[[690,1380]],5:[],6:[[690,1410]]},
place:(W,H,ph,A)=>{if(ph){const t=document.querySelector('.txt0').offsetTop-22,s=Math.max(W*1.0,t/(A*.86));return{s,x:s*.5,y:t-.36*s*A}}const s=Math.max(W*.55,H/(A*.88));return{s,x:W*.45+s*.5,y:s*A*.5-.015*s*A}},
fs:`float on(float d){float x=clamp((T-d)/1.5,0.,1.);float fl=1.-.35*step(.02,x)*step(x,.35)*step(.5,fract(sin(floor(T*22.)+d*7.)*43.));return x*x*(3.-2.*x)*fl;}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 u=(f-C)/S/vec2(1.,A)+.5;
float a=on(.35),b=on(.95),c=on(1.55);vec3 G=vec3(a,b,c);
vec3 d=texture2D(I,clamp(u,0.,1.)).rgb;
vec3 yy=vec3(.69,.44,.18);vec3 w=exp(-pow((vec3(u.y)-yy)/.21,vec3(2.)));float s=dot(w,G)/max(dot(w,vec3(1.)),.001);
float all=(a+b+c)/3.;float side=1.-.35*smoothstep(.25,.8,u.x);
float rn=.5+.5*sin(u.x*7.+T*.55+n(u*vec2(9.,14.))*2.2);
float me=smoothstep(.22,.30,u.x)*smoothstep(.80,.70,u.x);
vec3 fr=d*vec3(.10,.12,.22);vec3 li=d*mix(vec3(1.06,.96,.84),vec3(1.16,1.04,.88),rn*me)*mix(1.,1.06,side);
vec3 o=mix(fr,li,s*mix(.55+.45*side,1.,all));
o+=d*vec3(1.,.42,.10)*s*(1.-all)*.55*side;
float hx=smoothstep(.02,.06,u.x)*smoothstep(.275,.20,u.x);float hy=smoothstep(.065,.085,u.y)*smoothstep(.285,.265,u.y)*G.z+smoothstep(.335,.355,u.y)*smoothstep(.545,.525,u.y)*G.y+smoothstep(.590,.61,u.y)*smoothstep(.785,.765,u.y)*G.x;
float pulse=.88+.12*sin(T*2.1+u.y*9.);float hot=hx*hy*smoothstep(.22,.55,d.r)*smoothstep(.05,.22,d.r-d.g);o+=vec3(.62,.17,.02)*hot*pulse;
o+=vec3(.30,.085,.015)*exp(-pow((u.x-.10)/.20,2.))*s*.55;
vec3 P=vec3(.078,.216,.769);float x=F>.5?C.y+.36*S*A-f.y:f.x-(C.x-S*.5);
vec3 p=P*(1.-.10*n(f/R.y*2.))+vec3(.42,.10,.03)*exp(min(x,0.)/(R.y*.10))*s*(F>.5?.25:.6);
o*=1.-.55*smoothstep(.16*R.y,0.,f.y)*(F>.5?.8:.6);
o=mix(p,o,step(0.,x));o+=(h(f*.7+fract(T))-.5)/220.;gl_FragColor=vec4(o,1.);}`};
