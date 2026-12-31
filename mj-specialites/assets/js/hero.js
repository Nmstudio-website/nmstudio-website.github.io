/* M&J : les braises prennent, la flamme monte */
window.SITE={wa:'41783013982',place:(W,H,ph,A)=>{if(ph){const h=H*.72,s=Math.max(W,h/A);return{s,x:W*.5,y:h-s*A*.5}}const s=Math.max(W*.47,H/A);return{s,x:W-s*.5,y:H-s*A*.5}},
fs:`void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(f-C)/S;vec2 g=f/R;vec2 u=vec2(q.x+.5,q.y/A+.5);
vec3 nuit=mix(vec3(.035,.085,.215),vec3(.022,.050,.135),g.y);
float haut=smoothstep(.72,.55,u.y);vec2 w=vec2(fb(vec2(u.x*5.,u.y*6.+T*1.55))-.47,fb(vec2(u.x*6.+9.,u.y*5.+T*1.25))-.47);
vec2 z=u+w*vec2(.085,.060)*haut*smoothstep(.75,.2,u.y)*(.4+.6*(1.-u.y));z=clamp(z,0.,1.);vec3 v=texture2D(I,z).rgb;
float fl=smoothstep(.10,.50,v.r-v.b*.7)*smoothstep(.74,.64,u.y);float mont=mix(.92,-.35,pow(smoothstep(.5,3.4,T),.8));float lic=fb(vec2(u.x*7.,u.y*4.+T*1.8));float ok=smoothstep(-.10,.10,u.y-mont+(lic-.5)*.55);
vec3 sans=vec3(.040,.036,.048)+vec3(.030,.018,.012)*fb(u*vec2(5.,7.))+v*.10;v=mix(v,mix(sans,v*(1.+.25*(lic-.5)),ok),fl);
float br=mix(.10,1.,smoothstep(.2,2.6,T))*(.93+.09*sin(T*9.+3.*sin(T*3.7))*smoothstep(1.,3.,T));float pr=smoothstep(.62,.70,u.y);v=mix(v,v*br+vec3(.9,.20,.02)*pow(fb(u*vec2(26.,46.)),3.)*1.6*(1.-br)*1.2*smoothstep(.70,.80,u.y),pr);
float l=mix(pow(smoothstep(.0,.46,u.x),1.5),smoothstep(1.,.80,u.y)*1.,F);float dedans=step(0.,u.x)*step(u.x,1.);vec3 c=mix(nuit,v,l*dedans*(F>.5?1.:1.));
float hal=smoothstep(1.,3.6,T)*(.85+.12*sin(T*7.+2.*sin(T*2.9)));c+=vec3(.95,.38,.08)*hal*.20*exp(-pow(length((g-vec2(mix(.70,.5,F),mix(.55,.40,F)))*vec2(1.7,1.5)),2.)*2.2);
for(int i=0;i<16;i++){float k=float(i);float s=h(vec2(k,3.));float t=fract(T*(.10+.10*s)+h(vec2(k,7.)));vec2 e=vec2((h(vec2(k,1.))-.5)*.75+.07*sin(t*9.+k*2.),.62-t*1.35);e.x-=t*t*.28*(1.-F);float r=length((q-vec2(e.x,(e.y-.5)*A))*vec2(1.,.75));c+=vec3(1.,.55,.16)*(.0000055/(r*r+.000006))*(1.-t)*smoothstep(0.,.1,t)*smoothstep(1.6,3.4,T);}
c+=(h(f*.7+fract(T))-.5)/200.;gl_FragColor=vec4(c,1.);}`};
