/* Burgerlution : les couches flottent, puis le burger s'assemble */
window.SITE={wa:'41766124971',max:12,mask:'assets/img/couches.webp',last:1230,hours:{0:[],1:[],2:[[690,840],[1110,1290]],3:[[690,840],[1110,1290]],4:[[690,840],[1110,1290]],5:[[690,840],[1110,1290]],6:[[690,840],[1110,1290]]},
place:(W,H,ph,A)=>{if(ph){const t=document.querySelector('.txt0').offsetTop,s=Math.min(W*1.12,(t-74)/.76/A);return{s,x:W*.5,y:t-8-s*A*.36}}const s=Math.min(W*.5,H*.98/A);return{s,x:W*.735,y:H*.54}},
fs:`float bo(float x){x=clamp(x,0.,1.);float e=1.-pow(1.-x,3.);return e;}
vec3 px(vec2 u){vec2 e=smoothstep(vec2(0.),vec2(.10,.05),u)*smoothstep(vec2(0.),vec2(.10,.04),1.-u);return (u.x<0.||u.y<0.||u.x>1.||u.y>1.)?vec3(0.):max(texture2D(I,u).rgb-.022,0.)*1.03*e.x*e.y;}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 q=(f-C)/S;vec2 g=f/R;
vec3 c=mix(vec3(.050,.036,.030),vec3(.020,.014,.012),length((q-vec2(0.,.05))*vec2(.9,.9)));
float lum=smoothstep(0.,.9,T);vec3 som=vec3(0.);
for(int i=0;i<5;i++){float k=float(i);float o0=i==0?-.150:i==1?-.082:i==2?-.034:i==3?.012:.075;o0*=mix(1.,.86,F);
float t0=i==4?1.35:i==3?1.45:i==2?1.62:i==1?1.76:1.92;float e=clamp((T-t0)/.42,0.,1.);float fall=1.-e*e*(3.-2.*e);float z=T-t0-.42;float reb=z>0.?-.016*exp(-z*7.)*sin(z*24.)*(i==4?.3:1.):0.;
float fl=fall*(o0+.006*sin(T*2.+k*1.3));float rot=fall*(.035*sin(T*1.1+k*2.1));vec2 p=q;p.y-=fl+reb;p=vec2(p.x*cos(rot)-p.y*sin(rot),p.x*sin(rot)+p.y*cos(rot));
vec2 u=vec2(p.x+.5,p.y/A+.5);vec3 m=texture2D(M,u).rgb;float l5=min(m.r,m.g),w=i==0?m.r-l5:i==1?m.g-l5:i==2?m.b:i==3?1.-max(m.r,max(m.g,m.b)):l5;
vec3 v=px(u)*clamp(w,0.,1.);som=max(som,v);}
float ch=smoothstep(2.25,2.4,T)*(1.-smoothstep(2.4,3.3,T));
float ray=exp(-pow((q.x*.8-q.y*.5+1.0-(T-2.5)*1.3)*5.,2.))*step(2.5,T);
som*=lum*(1.+.55*ray);c+=som;
c+=vec3(.95,.42,.12)*ch*.10*exp(-pow(length(q-vec2(0.,.22))*2.4,2.));
vec2 vp=vec2(q.x*3.,q.y*2.2+T*.20);float va=fb(vp+fb(vp*1.5+T*.06));c+=vec3(.9,.8,.7)*smoothstep(.52,.95,va)*exp(-pow(length((q+vec2(0.,.33))/vec2(.34,.26)),2.))*.22*smoothstep(3.,5.,T);
c+=(h(f*.7+fract(T))-.5)/200.;gl_FragColor=vec4(c,1.);}`};
