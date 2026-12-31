/* Sosiji : le bibimbap tourne, puis tout reprend sa place */
window.SITE={wa:'41762881613',max:10,last:1260,hours:{0:[[1110,1290]],1:[],2:[[690,840],[1110,1320]],3:[[690,840],[1140,1320]],4:[[690,840],[1110,1320]],5:[[690,840],[1110,1320]],6:[[1110,1320]]},
place:(W,H,ph)=>{if(ph){const t=document.querySelector('.txt0').offsetTop,s=Math.min(W*1.1,(t-80));return{s,x:W*.56,y:t-12-s*.5}}const s=Math.min(W*.58,H*1.02);return{s,x:W*.745,y:88+s*.5}},
fs:`void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(f-C)/S;vec2 g=f/R;
vec3 c=mix(vec3(.800,.925,.855),vec3(.690,.860,.770),smoothstep(.0,1.1,length(g-vec2(.15,.1))));c+=(n(f/R.y*260.)-.5)*.010;
float e=1.-pow(1.-clamp(T/4.2,0.,1.),4.);float a0=smoothstep(0.,.9,T);
float sh=0.;for(int i=0;i<4;i++){float k=float(i)*.022;sh+=smoothstep(.50+k,.42,length(q-vec2(-.030,.050)))*.25;}c*=1.-vec3(.52,.42,.46)*sh*a0*.8;
float r=length(q);float gr=mix(.86,1.,1.-pow(1.-clamp(T/1.6,0.,1.),3.));q/=gr;r=length(q);
float tw=(1.-e)*(9.5*exp(-r*5.2)+1.6)*smoothstep(.50,.30,r)+(1.-e)*.9;tw*=1.;
float cs=cos(tw),sn=sin(tw);vec2 p=vec2(q.x*cs-q.y*sn,q.x*sn+q.y*cs);vec2 u=p+.5;
vec4 d=texture2D(I,u);float al=r<.4925?d.a:0.;vec3 v=al>.01?d.rgb/al:vec3(0.);
float sm=(1.-e)*.0045;if(sm>.0002){vec3 s=v;for(int i=1;i<4;i++){float a=float(i)*sm*4.;vec2 w=vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));vec4 z=texture2D(I,w+.5);s+=z.rgb/max(z.a,.01);}v=s/4.;}
v=pow(v,vec3(.94));float ang=atan(q.y,q.x);v+=vec3(1.,.97,.9)*smoothstep(.40,.47,r)*smoothstep(.492,.47,r)*(.16*pow(max(cos(ang+2.3),0.),14.)+.10*pow(max(cos(ang-.7),0.),20.));
float ray=exp(-pow((q.x+q.y*.7+1.1-(T-2.6)*.9)*4.,2.))*step(2.6,T);v*=1.+.22*ray;
c=mix(c,v,al*a0);
vec2 vp=vec2(q.x*3.4,q.y*2.4+T*.18);float va=fb(vp+fb(vp*1.4+T*.05)*1.3);c=mix(c,vec3(1.),smoothstep(.48,.9,va)*exp(-pow(length((q+vec2(0.,.10))/vec2(.30,.34)),2.))*.34*smoothstep(3.2,5.4,T));
c+=(h(f*.7+fract(T))-.5)/230.;gl_FragColor=vec4(c,1.);}`};
