// Glow First engine: one shop photo, one wall plane, a sign in millimetres, any hour of the evening.
(()=>{
const V=(a,b,c)=>[a,b,c],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(...a),mul=(a,k)=>a.map(x=>x*k);
const inv3=m=>{const[a,b,c,d,e,f,g,h,i]=m,A=e*i-f*h,B=f*g-d*i,C=d*h-e*g,D=1/(a*A+b*B+c*C);return[A,c*h-b*i,b*f-c*e,B,a*i-c*g,c*d-a*f,C,b*g-a*h,a*e-b*d].map(x=>x*D)};
// unit square -> quad (TL,TR,BR,BL); row-major 3x3
const sq2q=q=>{const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,dx1=x1-x2,dx2=x3-x2,sx=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,sy=y0-y1+y2-y3,D=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/D,h=(dx1*sy-sx*dy1)/D;return[x1-x0+g*x1,x3-x0+h*x3,x0,y1-y0+g*y1,y3-y0+h*y3,y0,g,h,1]};
const ap=(m,x,y)=>{const w=m[6]*x+m[7]*y+m[8];return[(m[0]*x+m[1]*y+m[2])/w,(m[3]*x+m[4]*y+m[5])/w]};
// camera pose guess from the quad; hMM = height of the marked area in millimetres
function plane(q,W,H,hMM=600,f){f=f||.76*Math.max(W,H);const S=sq2q(q),cx=W/2,cy=H/2,Ki=c=>[(c[0]-cx*c[2])/f,(c[1]-cy*c[2])/f,c[2]],k1=Ki([S[0],S[3],S[6]]),k2=Ki([S[1],S[4],S[7]]),ar=Math.min(60,Math.max(.05,len(k1)/len(k2))),w=hMM*ar;
 const a=[S[0]/w,S[3]/w,S[6]/w],b=[S[1]/hMM,S[4]/hMM,S[7]/hMM],c=[S[2],S[5],S[8]],r1=Ki(a),r2=Ki(b),L=Math.sqrt(len(r1)*len(r2));let n=cross(r1,r2);n=mul(n,L/len(n));if(n[2]>0)n=mul(n,-1);const v=[f*n[0]+cx*n[2],f*n[1]+cy*n[2],n[2]];
 const M=[a[0],b[0],c[0],a[1],b[1],c[1],a[2],b[2],c[2]],t=Ki(c),mid=[0,1,2].map(i=>r1[i]*w/2+r2[i]*hMM/2+t[i]);return{w,h:hMM,M,I:inv3(M),h1:a,h2:b,h3:c,v,dist:len(mid)/L,to:(x,y,z=0)=>{const s=[0,1,2].map(i=>a[i]*x+b[i]*y+c[i]+z*v[i]);return[s[0]/s[2],s[1]/s[2]]},from:(x,y)=>ap(inv3(M),x,y)}}

const VS=`#version 300 es
in vec2 p;out vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0,1);}`;
const HEAD=`#version 300 es
precision highp float;precision highp sampler2D;in vec2 uv;out vec4 o;`;
const SCENE=HEAD+`
uniform sampler2D photo,zones,front,art,b0,b1,b2,b3,g1,g2,g3,g4;
uniform vec2 S;uniform vec3 h1,h2,h3,v;uniform vec4 R;/*region w,h, margin, texw*/ uniform vec4 P;/*panel x0,y0,x1,y1*/
uniform vec3 panC,sideC,ledC;uniform float panOn,panGloss,typ,zp,zs,zt,bright,cover,shift,ev,amb,s,solo,grain,opaque,skyOn,seed,ref,dayl,hasSign;uniform vec3 tint;uniform float emitOnly;
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec2 at(vec2 p,float z){vec3 c=h3+z*v;float a=h1.x-p.x*h1.z,b=h2.x-p.x*h2.z,d=h1.y-p.y*h1.z,e=h2.y-p.y*h2.z,f=p.x*c.z-c.x,g=p.y*c.z-c.y,D=a*e-b*d;return vec2(f*e-b*g,a*g-f*d)/D;}
vec2 im(vec2 m){vec3 q=h1*m.x+h2*m.y+h3;return q.xy/q.z;}
vec2 tx(vec2 m){return (m+R.z)/(R.xy+2.*R.z);}
float rect(vec2 m,vec4 r,vec2 fw){vec2 a=(m-r.xy)/fw+.5,b=(r.zw-m)/fw+.5;return clamp(a.x,0.,1.)*clamp(a.y,0.,1.)*clamp(b.x,0.,1.)*clamp(b.y,0.,1.);}
float hash(vec2 p){uvec2 u=uvec2(ivec2(floor(p*8.))+ivec2(70000));u=u*1664525u+1013904223u;u.x+=u.y*1664525u;u.y+=u.x*1664525u;u^=u>>16u;u.x+=u.y*1664525u;return float((u.x^(u.x>>16u))>>8u)/16777216.;}
vec3 soft(vec3 b,vec3 a){float m=max(a.x,max(a.y,a.z))+1e-5;vec3 h=a/m;float k=1.-exp(-m);h=mix(h,vec3(1),.34*smoothstep(1.1,6.,m));vec3 x=h*k;return b+x*(1.-min(b,vec3(1)));}
void main(){vec2 p=vec2(uv.x,1.-uv.y)*S,q=p/S;vec3 ph=texture(photo,q,-.4).rgb;if(emitOnly>.5)ph=textureLod(photo,q,1.5).rgb;vec4 zn=texture(zones,q);vec4 fr=texture(front,q);
 float sky=zn.b*skyOn,lit=zn.r,dk=zn.g;vec3 A=vec3(amb)*tint;
 /* photo as it would sit under this hour */
 vec3 base=ph*A;
 if(s>0.){float l=lum(ph);vec3 bl=textureLod(photo,q,4.5).rgb;
  vec3 night=mix(vec3(.050,.085,.19),vec3(.012,.018,.042),smoothstep(.45,1.,s))*mix(.75,1.7,smoothstep(0.,.55,q.y));night*=.72+.5*lum(bl);
  vec3 sk=mix(ph*A,night,smoothstep(.12,.6,s));base=mix(base,sk,sky);
  vec3 glass=min(ph,vec3(.02))*A*.8;base=mix(base,glass+min(ph,vec3(.35))*A*.12,dk*smoothstep(.15,.6,s));}
 vec3 em=vec3(0);float wl=lit*smoothstep(.12,.55,s)*(1.-fr.a);
 if(wl>0.){float l=lum(ph),fram=smoothstep(.42,.62,l);vec3 bl=textureLod(photo,q,3.).rgb;vec3 warm=vec3(1.,.70,.40);float c=clamp(l*3.1,0.,1.25);vec3 hue=mix(vec3(1),ph/(l+.01),.55);vec3 e=warm*hue*(3.5+58.*pow(c,1.12))*(1.-fram);base=mix(base,base*.35,wl*(1.-fram));em+=e*wl;}
 float al=0.;vec3 col=base;vec3 emS=vec3(0);
 if(hasSign>.5){
 vec2 m0=at(p,0.),fw=max(fwidth(m0),vec2(.01));float inR=rect(m0,vec4(0,0,R.xy),fw);
 float near=rect(m0,vec4(-R.z*.98,-R.z*.98,R.xy+R.z*.98),fw);
 vec3 wallA=ph;
 /* what is behind the letters */
 if(cover>.5&&cover<1.5){vec2 k=im(m0+vec2(0,shift));vec3 w=texture(photo,k/S).rgb;float ft=rect(m0,vec4(R.x*.004,R.y*.02,R.x*.996,R.y*.98),fw*4.);wallA=mix(ph,w,ft);col=wallA*A;}
 float ill=ref;/* light on a white surface in the photo */
 float grd=clamp(lum(textureLod(photo,q,7.).rgb)/max(ref*.30,.02),.75,1.15);ill*=mix(1.,grd,.35);
 /* shadow of panel or letters on the wall */
 float dep=panOn>.5?zp:zt;vec4 k1=texture(b0,tx(m0-vec2(dep*.12,dep*.55))),k2=texture(b1,tx(m0-vec2(dep*.2,dep*.9)));
 float sh=0.;
 if(panOn>.5){vec4 r=P+vec4(dep*.10,dep*.35,dep*.10,dep*.6);vec2 d2=max(max(r.xy-m0,m0-r.zw),0.);sh=.55*exp(-dot(d2,d2)/(dep*dep*.5+1.));sh*=smoothstep(-dep,dep*.3,m0.y-P.y);}
 else sh=clamp(k1.a*.42+k2.a*.30,0.,.62)*(typ>2.5?.45:1.);
 col*=1.-sh*near*mix(1.,.55,s);
 /* light the sign throws on the wall itself */
 vec3 halo=vec3(0);bool hb=typ>1.5&&typ<2.5;vec4 e0=texture(b0,tx(m0)),e1=texture(b1,tx(m0)),e2=texture(b2,tx(m0)),e3=texture(b3,tx(m0));vec2 edge=min(tx(m0),1.-tx(m0));if(hb){e0.rgb=e0.aaa;e1.rgb=e1.aaa;e2.rgb=e2.aaa;e3.rgb=e3.aaa;}float wd=smoothstep(0.,.10,min(edge.x,edge.y))*near*(1.-sky);
 /* a diffuse opening h above a wall lights it with 1/(pi h^2 (1+(d/h)^2)^2): these four weights follow that curve to within .005 */vec3 hl=(e0.rgb*.28+e1.rgb*.48+e2.rgb*.19+e3.rgb*.05)*wd;
 float hk=typ<.5?0.:typ<1.5?.06:typ<2.5?.92:.95;
 vec3 HL=hl*ledC*bright*hk*410.;
 if(typ>2.5)HL=hl*bright*hk*380.;
 if(panOn<.5)em+=wallA*HL/max(ref,.35)*(1.-fr.a);
 /* panel */
 float a=0.;vec3 cs=col;vec3 pe=vec3(0);
 if(panOn>.5){float sd=0.,ff;for(int i=0;i<9;i++){float z=zp*float(i)/8.;sd=max(sd,rect(at(p,z),P,fw));}
  vec2 mf=at(p,zp);ff=rect(mf,P,fw);vec2 c=(P.xy+P.zw)*.5,hs=(P.zw-P.xy)*.5;float top=step(mf.y,P.y),bot=step(P.w,mf.y);vec3 sdc=(typ<.5?vec3(.46,.48,.48):panC*.8)*ill*A*(top>.5?1.15:bot>.5?.34:.72);
  em*=1.-sd;cs=mix(cs,sdc,sd);vec3 pc=panC;float br=.985+.03*hash(floor(vec2(mf.x*.02,mf.y*.9)));
  vec2 et=max(P.xy+18.-mf,mf-(P.zw-18.));float rim=typ<.5?smoothstep(-2.,2.,max(et.x,et.y)):0.;
  vec2 tf=tx(mf);vec4 f0=texture(b0,tf-vec2(0,dep*.0)),f1=texture(b1,tf);
  float ds=0.;if(typ>.5){float zg=zt-zp;ds=clamp(texture(b0,tx(mf-vec2(zg*.12,zg*.5))).a*.5+texture(b1,tx(mf-vec2(zg*.2,zg*.8))).a*.3,0.,.7)*(typ>2.5?.5:1.);}
  vec3 pf=mix(pc*br,vec3(.52,.54,.54),rim)*ill*A*(1.-ds*mix(1.,.5,s))*mix(1.03,.94,clamp((mf.y-P.y)/(P.w-P.y),0.,1.));
  cs=mix(cs,pf,ff);
  if(typ<.5){float yy=(mf.y-P.y)/(P.w-P.y),tube=.93+.07*cos((yy-.5)*6.2832*1.5);float ed=1.-.16*exp(-max(0.,-max(et.x,et.y))/45.);pe=(opaque>.5?vec3(0):pc*ledC*tube*ed*bright*165.)*(1.-rim)*ff;}
  else{vec4 hh4=texture(b0,tf)*.28+texture(b1,tf)*.48+texture(b2,tf)*.19+texture(b3,tf)*.05;vec3 hh=hb?hh4.aaa:hh4.rgb;pe=pc*(typ>2.5?hh*380.:hh*ledC*410.)*bright*hk*ff;}
  a=max(a,sd);em=mix(em,vec3(0),sd)+pe;col=cs;}
 /* letters */
 float zf=typ<.5?zp:zt;vec2 mf=at(p,zf);vec4 T=texture(art,tx(mf));float box=step(0.,min(min(tx(mf).x,tx(mf).y),min(1.-tx(mf).x,1.-tx(mf).y)));T*=box;float fa=T.a;vec3 fc=T.rgb/max(T.a,.004);
 if(typ>.5&&typ<2.5){float sd=0.;float hz=0.;for(int i=0;i<22;i++){float z=mix(zs,zt,float(i)/21.);float t=texture(art,tx(at(p,z))).a;if(t>sd){sd=t;hz=float(i)/21.;}}
   vec2 g=vec2(1.5,0);vec2 mm=at(p,mix(zs,zt,hz));float gy=texture(b0,tx(mm+vec2(0,14))).a-texture(b0,tx(mm-vec2(0,14))).a,gx=texture(b0,tx(mm+vec2(14,0))).a-texture(b0,tx(mm-vec2(14,0))).a;
   float shd=clamp(.62+gy*1.5-abs(gx)*.1,.22,1.15);vec3 sc=sideC*ill*A*shd;col=mix(col,sc,sd);em*=1.-sd;if(typ>1.5)em+=vec3(0);
   a=max(a,sd);}
 vec3 faceDay=fc*ill*A*(typ>2.5?.95:1.);
 if(typ>1.5&&typ<2.5){float st=.5+.5*hash(floor(vec2(mf.x*.05,mf.y*1.6)));faceDay*=.93+.10*st;faceDay+=ill*A*.05*smoothstep(R.y,0.,mf.y);}
 col=mix(col,faceDay,fa);
 vec3 fe=vec3(0);
 if(typ<.5){float yy=(mf.y-P.y)/(P.w-P.y),tube=.93+.07*cos((yy-.5)*6.2832*1.5);vec3 thru=fc*fc*.55+fc*.45;fe=thru*ledC*tube*bright*(opaque>.5?300.:175.);}
 else if(typ<1.5){float ed=mix(.80,1.,smoothstep(.45,1.,texture(b0,tx(mf)).a));vec3 thru=fc*fc*.35+fc*.65;fe=thru*ledC*ed*bright*300.;}
 else if(typ>2.5)fe=fc*bright*460.;
 em=mix(em,fe,fa);emS=em;a=max(a,fa);al=a;
 if(grain>0.){float n=(hash(p)+hash(p+7.1)+hash(p+13.7)-1.5)*grain;col+=n*a*max(sqrt(max(lum(col),0.))*1.2,.02);}
 /* things standing in front */
 vec3 fc2=pow(fr.rgb,vec3(2.2));col=mix(col,fc2*A,fr.a);em*=1.-fr.a;al*=1.-fr.a;
 }
 if(emitOnly>.5){o=vec4(em*(1.-.0*s),1);return;}
 /* light reaching the street */
 vec3 G1=texture(g1,uv).rgb,G2=texture(g2,uv).rgb,G3=texture(g3,uv).rgb,G4=texture(g4,uv).rgb;
 vec3 irr=G2*.30+G3*1.25+G4*2.9;float below=0.;if(hasSign>.5){vec2 m0=at(p,0.);below=smoothstep(R.y*.8,R.y*3.2,m0.y);}
 float gw=typ<.5?.42:typ<1.5?.22:typ<2.5?.14:.36;vec3 add=min(ph,vec3(.8))*irr*mix(gw,.95,below)*(1.-sky)*(1.-al)*(1.-.8*dk)*(1.-.6*lit)*(1.+1.4*fr.a);
 vec3 glare=G1*.030+G2*.022+G3*.012;
 vec3 L=(em+add+glare*mix(1.,.6,0.))*ev;
 vec3 c=soft(col,L);
 if(s>.3){float n=(hash(p+3.3)+hash(p+9.1)-1.)*.006*s;c+=n;}
 c=clamp(c,0.,1.);o=vec4(mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)),1);
}`;
const BLUR=HEAD+`uniform sampler2D t;uniform vec2 d;uniform float sg;uniform float pre;void main(){vec4 a=vec4(0);float w=0.;for(int i=-12;i<=12;i++){float x=float(i)*sg*3./12.,k=exp(-x*x/(2.*sg*sg));vec4 c=texture(t,uv+d*x);if(pre>.5)c.rgb=pow(max(c.rgb/max(c.a,.004),0.),vec3(1.))*c.a;a+=c*k;w+=k;}o=a/w;}`;
const COPY=HEAD+`uniform sampler2D t;uniform vec2 px;void main(){o=.25*(texture(t,uv+px*vec2(-.5,-.5))+texture(t,uv+px*vec2(.5,-.5))+texture(t,uv+px*vec2(-.5,.5))+texture(t,uv+px*vec2(.5,.5)));}`;

class Engine{
 constructor(cv){this.cv=cv;const g=this.g=cv.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true,premultipliedAlpha:false});if(!g)throw Error('webgl2');
  this.hf=!!(g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float'));g.getExtension('OES_texture_float_linear');this.max=Math.min(4096,g.getParameter(g.MAX_TEXTURE_SIZE));
  this.pr={};for(const[k,f]of[['s',SCENE],['b',BLUR],['c',COPY]])this.pr[k]=this.prog(f);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
  this.T={};this.F={};const one=document.createElement('canvas');one.width=one.height=2;for(const k of['zones','front','art'])this.up(k,one)}
 prog(f){const g=this.g,p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,f]]){const q=g.createShader(t);g.shaderSource(q,s);g.compileShader(q);if(!g.getShaderParameter(q,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(q));g.attachShader(p,q)}g.bindAttribLocation(p,0,'p');g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i);u[a.name]=[g.getUniformLocation(p,a.name),a.type]}return{p,u}}
 up(k,src,srgb,pre){const g=this.g;let t=this.T[k];if(!t){t=this.T[k]=g.createTexture()}g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!pre);g.texImage2D(g.TEXTURE_2D,0,srgb?g.SRGB8_ALPHA8:g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,src);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);for(const w of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,w,g.CLAMP_TO_EDGE);const e=g.getExtension('EXT_texture_filter_anisotropic');if(e)g.texParameterf(g.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,8)}
 fb(k,w,h){const g=this.g;let f=this.F[k];if(f&&f.w==w&&f.h==h)return f;if(f){g.deleteTexture(f.t);g.deleteFramebuffer(f.f)}const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,this.hf?g.RGBA16F:g.RGBA8,w,h,0,g.RGBA,this.hf?g.HALF_FLOAT:g.UNSIGNED_BYTE,null);for(const x of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,x,g.LINEAR);for(const x of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,x,g.CLAMP_TO_EDGE);const b=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,b);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return this.F[k]={t,f:b,w,h}}
 run(pr,out,U,tex){const g=this.g;g.useProgram(pr.p);g.bindFramebuffer(g.FRAMEBUFFER,out?out.f:null);g.viewport(0,0,out?out.w:this.cv.width,out?out.h:this.cv.height);let i=0;for(const k in tex){if(!pr.u[k])continue;g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,tex[k]);g.uniform1i(pr.u[k][0],i++)}for(const k in U){const q=pr.u[k];if(!q)continue;const v=U[k];if(typeof v=='number'||typeof v=='boolean')g.uniform1f(q[0],+v);else g['uniform'+v.length+'fv'](q[0],v)}g.drawArrays(g.TRIANGLES,0,3)}
 setPhoto(src){this.W=src.width;this.H=src.height;this.up('photo',src,true)}
 setArt(cv){this.up('art',cv,true,false);this.aw=cv.width;this.ah=cv.height;this.dirty=true}
 blurs(L){const g=this.g,w=640,h=Math.max(16,Math.round(640*this.ah/this.aw)),mm=L.R[0]+2*L.R[2],k=w/mm;const so=Math.max(18,L.so);let pv=0;[so*.45,so*.9,so*1.9,so*4.6].forEach((s,i)=>{const S=Math.max(.6,s*k),sg=Math.sqrt(Math.max(.3,S*S-pv*pv)),a=this.fb('ta',w,h),b=this.fb('b'+i,w,h),src=i?this.F['b'+(i-1)].t:this.T.art;pv=S;this.run(this.pr.b,a,{d:[1/w,0],sg,pre:0},{t:src});this.run(this.pr.b,b,{d:[0,1/h],sg,pre:0},{t:a.t})})}
 render(L,s,o={}){const g=this.g,cv=this.cv,W=o.w||cv.width,H=Math.round(W*this.H/this.W);if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}
  const on=!!L;L=L||{h1:[1,0,0],h2:[0,1,0],h3:[0,0,1],v:[0,0,0],R:[1,1,1,1],P:[0,0,1,1],panC:[1,1,1],sideC:[1,1,1],ledC:[1,1,1]};if(on&&(this.dirty||this.so!=L.so)){this.blurs(L);this.dirty=false;this.so=L.so}
  /* hour: 0 day, .5 dusk, 1 night. luminance of a white wall in cd/m2 */
  const Wd=2600,k=s<=.5?Math.exp(Math.log(26/Wd)*Math.pow(s/.5,.8)):Math.exp(Math.log(26/Wd)+(s-.5)/.5*Math.log(7/26)),lw=Wd*k,ex=1/(lw+Math.min(78,2600*Math.pow(s,1.2)));const day=lw*ex,mix=(a,b,t)=>a+(b-a)*t,S=t=>Math.max(0,Math.min(1,t)),ts=S(s/.45),tn=S((s-.5)/.5);
  const tint=[mix(mix(1,.74,ts),.88,tn),mix(mix(1,.83,ts),.84,tn),mix(mix(1,1.12,ts),.92,tn)];
  const U={S:[this.W,this.H],h1:L.h1,h2:L.h2,h3:L.h3,v:L.v,R:L.R,P:L.P,panC:L.panC,sideC:L.sideC,ledC:L.ledC,panOn:L.panOn||0,typ:L.typ||0,zp:L.zp||0,zs:L.zs||0,zt:L.zt||0,bright:o.off?0:(L.bright??1),cover:L.cover||0,shift:L.shift||0,ev:s<=0&&o.off?0:ex,amb:s<=0?1:day,s,opaque:L.opaque||0,skyOn:o.sky===false?0:1,seed:0,ref:L.ref||.8,grain:L.grain||0,tint:s<=0?[1,1,1]:tint,hasSign:on?1:0,emitOnly:1};
  const tx={photo:this.T.photo,zones:this.T.zones,front:this.T.front,art:this.T.art,b0:this.F.b0?.t||this.T.art,b1:this.F.b1?.t||this.T.art,b2:this.F.b2?.t||this.T.art,b3:this.F.b3?.t||this.T.art};
  const ew=Math.min(1024,W),eh=Math.round(ew*H/W),E=this.fb('E',ew,eh);const z=this.T.art;this.run(this.pr.s,E,U,{...tx,g1:z,g2:z,g3:z,g4:z});
  let p=E;for(let i=0;i<5;i++){const n=this.fb('d'+i,Math.max(4,p.w>>1),Math.max(4,p.h>>1));this.run(this.pr.c,n,{px:[1/p.w,1/p.h]},{t:p.t});p=n}
  [[1,2.2],[2,4.2],[3,7],[4,11]].forEach(([l,sg],i)=>{const n=this.F['d'+l],a=this.fb('ha'+i,n.w,n.h),b=this.fb('g'+(i+1),n.w,n.h);this.run(this.pr.b,a,{d:[1/n.w,0],sg,pre:0},{t:n.t});this.run(this.pr.b,b,{d:[0,1/n.h],sg,pre:0},{t:a.t})});
  this.run(this.pr.s,null,{...U,emitOnly:0},{...tx,g1:this.F.g1.t,g2:this.F.g2.t,g3:this.F.g3.t,g4:this.F.g4.t})}
}
window.GF={Engine,plane,sq2q,inv3,ap};
})();

// what the photo itself can tell us: sky, white level, grain, wires and branches in front of the board
(()=>{
const px=(c,w)=>{const k=Math.min(1,w/c.width),a=document.createElement('canvas');a.width=Math.round(c.width*k);a.height=Math.round(c.height*k);const x=a.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(c,0,0,a.width,a.height);return x.getImageData(0,0,a.width,a.height)};
const box=(s,w,h,r)=>{const t=new Float32Array(w*h),o=new Float32Array(w*h);for(let y=0;y<h;y++){let a=0,n=0;for(let x=-r;x<w;x++){if(x+r<w){a+=s[y*w+x+r];n++}if(x-r-1>=0){a-=s[y*w+x-r-1];n--}if(x>=0)t[y*w+x]=a/n}}for(let x=0;x<w;x++){let a=0,n=0;for(let y=-r;y<h;y++){if(y+r<h){a+=t[(y+r)*w+x];n++}if(y-r-1>=0){a-=t[(y-r-1)*w+x];n--}if(y>=0)o[y*w+x]=a/n}}return o};
const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
function sky(photo){const s=px(photo,640),{width:w,height:h,data:d}=s,m=new Uint8Array(w*h),q=[],L=i=>(d[i*4]*3+d[i*4+1]*6+d[i*4+2])/10,ok=i=>{const r=d[i*4],g=d[i*4+1],b=d[i*4+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b);return L(i)>118&&b>=r-6&&(mx-mn<34||b==mx)};
 for(let x=0;x<w;x++)if(ok(x)&&(x==0||Math.abs(L(x)-L(x-1))<14)){m[x]=1;q.push(x)}
 while(q.length){const i=q.pop(),x=i%w,y=i/w|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=w||Y>=h*.8)continue;const j=Y*w+X;if(!m[j]&&ok(j)&&Math.abs(L(j)-L(i))<7.5&&Math.abs(d[j*4]-d[i*4])<9){m[j]=1;q.push(j)}}}
 let n=0;for(const v of m)n+=v;if(n<w*h*.004)return{mask:new Uint8ClampedArray(photo.width*photo.height),share:0};
 // between branches the sky comes in crumbs: let it grow into nearby pixels of the same colour
 const mean=r=>{const f=new Float32Array(m);return{wt:box(f,w,h,r),c:[0,1,2].map(k=>{const a=new Float32Array(w*h);for(let i=0;i<w*h;i++)a[i]=m[i]*d[i*4+k];return box(a,w,h,r)})}};
 const far=(D,i,q,j)=>{const e=[0,1,2].map(k=>D[i+k]-q.c[k][j]/q.wt[j]);return Math.abs(e[0])+Math.abs(e[1])+Math.abs(e[2])+Math.max(0,(D[i]-D[i+2])+4)*4};
 for(let it=0;it<22;it++){const q=mean(13);let c=0;for(let j=0;j<w*h*.75;j++)if(!m[j]&&q.wt[j]>.10&&far(d,j*4,q,j)<38){m[j]=1;c++}if(!c)break}
 const q1=mean(20),nr=box(new Float32Array(m),w,h,2);
 const W=photo.width,H=photo.height,P=photo.getContext('2d',{willReadFrequently:true}).getImageData(0,0,W,H).data,o=new Uint8ClampedArray(W*H),k=w/W;for(let y=0;y<H*.85;y++)for(let x=0;x<W;x++){const X=Math.min(w-1,x*k|0),Y=Math.min(h-1,y*k|0),j=Y*w+X;if(q1.wt[j]<.03)continue;const near=ss(.02,.2,nr[j]);if(near<.02)continue;o[y*W+x]=255*(1-ss(30,84,far(P,(y*W+x)*4,q1,j)))*near}
 return{mask:o,share:n/(w*h)}}
const lin=v=>Math.pow(v/255,2.2);
function levels(photo,skyM){const s=px(photo,480),{width:w,height:h,data:d}=s,a=[],W=photo.width,k=W/w;for(let y=h*.12|0;y<h;y++)for(let x=0;x<w;x++){if(skyM&&skyM[(y*k|0)*W+(x*k|0)]>60)continue;const i=(y*w+x)*4;a.push(lin(d[i])*.2126+lin(d[i+1])*.7152+lin(d[i+2])*.0722)}a.sort((x,y)=>x-y);const ref=Math.max(.34,Math.min(1,a[a.length*.975|0]*1.12));
 // grain: median absolute difference between neighbours
 const c=photo.getContext('2d'),t=c.getImageData(W*.3|0,photo.height*.4|0,220,220).data,g=[];for(let i=0;i<t.length-8;i+=4)g.push(Math.abs(t[i+1]-(t[i+5]+(t[i-3]??t[i+5]))/2));g.sort((x,y)=>x-y);return{ref,grain:Math.min(.05,g[g.length*.35|0]/255*1.1)}}
// board colour without what hangs in front of it, then "how different is this pixel"
function front(photo,quad,brush,auto,sens=1){const W=photo.width,H=photo.height,xs=quad.map(p=>p[0]),ys=quad.map(p=>p[1]),hh=Math.max(Math.hypot(xs[3]-xs[0],ys[3]-ys[0]),Math.hypot(xs[2]-xs[1],ys[2]-ys[1])),pad=Math.round(hh*.5);let x0=Math.max(0,Math.min(...xs)-pad|0),y0=Math.max(0,Math.min(...ys)-pad|0),x1=Math.min(W,Math.ceil(Math.max(...xs)+pad)),y1=Math.min(H,Math.ceil(Math.max(...ys)+pad));const w=x1-x0,h=y1-y0;
 const src=photo.getContext('2d').getImageData(x0,y0,w,h),d=src.data,inQ=new Uint8Array(w*h),c=document.createElement('canvas');c.width=w;c.height=h;const cx=c.getContext('2d',{willReadFrequently:true});cx.fillStyle='#fff';cx.beginPath();quad.forEach(([x,y],i)=>cx[i?'lineTo':'moveTo'](x-x0,y-y0));cx.fill();const q=cx.getImageData(0,0,w,h).data;for(let i=0;i<w*h;i++)inQ[i]=q[i*4+3]>200?1:0;
 let bk=null,be=null;if(brush){const b=brush.getContext('2d').getImageData(x0,y0,w,h).data;bk=new Uint8Array(w*h);be=new Uint8Array(w*h);for(let i=0;i<w*h;i++){if(b[i*4+3]>60){if(b[i*4]>128)bk[i]=1;if(b[i*4+1]>128)bk[i]=2;if(b[i*4+2]>128)be[i]=1}}}
 // coarse median grid along the board, using only pixels not brushed
 const G=Math.max(10,hh/5|0),gw=Math.ceil(w/G),gh=Math.ceil(h/G),grid=[0,1,2].map(()=>new Float32Array(gw*gh)),have=new Uint8Array(gw*gh),sp=new Float32Array(gw*gh);
 for(let gy=0;gy<gh;gy++)for(let gx=0;gx<gw;gx++){const v=[[],[],[]],R=G*1.6,cxx=(gx+.5)*G,cy=(gy+.5)*G;for(let y=Math.max(0,cy-R|0);y<Math.min(h,cy+R);y+=2)for(let x=Math.max(0,cxx-R*1.8|0);x<Math.min(w,cxx+R*1.8);x+=3){const i=y*w+x;if(!inQ[i]||(bk&&bk[i]))continue;for(let k=0;k<3;k++)v[k].push(d[i*4+k])}if(v[0].length>40){have[gy*gw+gx]=1;for(let k=0;k<3;k++){v[k].sort((a,b)=>a-b);grid[k][gy*gw+gx]=v[k][v[k].length*.55|0]}sp[gy*gw+gx]=v[1][v[1].length*.75|0]-v[1][v[1].length*.35|0]}}
 for(let it=0;it<gw+gh;it++){let ch=0;for(let j=0;j<gw*gh;j++)if(!have[j]){const X=j%gw,Y=j/gw|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=X+a,t=Y+b;if(u>=0&&t>=0&&u<gw&&t<gh&&have[t*gw+u]==1){for(let k=0;k<3;k++)grid[k][j]=grid[k][t*gw+u];sp[j]=sp[t*gw+u];have[j]=2;ch=1;break}}}for(let j=0;j<gw*gh;j++)if(have[j]==2)have[j]=1;if(!ch)break}
 const at=(g,x,y)=>{x=Math.max(0,Math.min(gw-1.001,x/G-.5));y=Math.max(0,Math.min(gh-1.001,y/G-.5));const X=x|0,Y=y|0,a=x-X,b=y-Y;return(g[Y*gw+X]*(1-a)+g[Y*gw+X+1]*a)*(1-b)+(g[(Y+1)*gw+X]*(1-a)+g[(Y+1)*gw+X+1]*a)*b};
 const A=new Float32Array(w*h),out=new ImageData(w,h),o=out.data;let cnt=0,tot=0;
 const edge=box(new Float32Array(inQ),w,h,Math.max(2,hh*.035|0));
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,b=bk?bk[i]:0;if(be&&be[i])continue;if(b==2){A[i]=1;continue}if(!b&&!(auto&&inQ[i]&&edge[i]>.97))continue;const B=[0,1,2].map(k=>at(grid[k],x,y)),l0=B[0]*.3+B[1]*.6+B[2]*.1,l=d[i*4]*.3+d[i*4+1]*.6+d[i*4+2]*.1,df=Math.abs(d[i*4]-B[0])*.3+Math.abs(d[i*4+1]-B[1])*.4+Math.abs(d[i*4+2]-B[2])*.3,n=3+at(sp,x,y);let a;if(b)a=ss(n*1.1+3,n*2.2+16,df);else a=l<l0?ss((n*1.6+9)/sens,(n*3+46)/sens,l0-l):0;if(!b){tot++;if(a>.4)cnt++}A[i]=a}
 const share=tot?cnt/tot:0;
 for(let i=0;i<w*h;i++){let a=A[i];if(a<=.01)continue;const y=i/w|0,x=i%w;for(let k=0;k<3;k++){const B=at(grid[k],x,y);o[i*4+k]=Math.max(0,Math.min(255,a>.97?d[i*4+k]:B+(d[i*4+k]-B)/Math.max(a,.35)))}o[i*4+3]=a*255}
 // colour bleeds outwards under soft edges so filtering stays clean
 if(brush){const X=photo.getContext('2d'),P=X.getImageData(0,0,W,H),b=brush.getContext('2d').getImageData(0,0,W,H).data,t=P.data;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,k=x>=x0&&x<x1&&y>=y0&&y<y1&&inQ[(y-y0)*w+x-x0];if(k){const j=((y-y0)*w+x-x0)*4;t[i]=o[j];t[i+1]=o[j+1];t[i+2]=o[j+2];t[i+3]=o[j+3]}else{const j=x>=x0&&x<x1&&y>=y0&&y<y1?o[((y-y0)*w+x-x0)*4+3]:0;t[i+3]=b[i+2]>128?0:b[i]>128||b[i+1]>128?b[i+3]:0}}return{img:P,x:0,y:0,w:W,h:H,share,rough:share>.16}}
 return{img:out,x:x0,y:y0,w,h,share,rough:share>.16}}
// mean reflectance of the board, for the halo advice
function reflect(photo,quad,ref){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d',{willReadFrequently:true}),xs=quad.map(p=>p[0]),ys=quad.map(p=>p[1]);x.drawImage(photo,Math.min(...xs),Math.min(...ys),Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys),0,0,64,64);const d=x.getImageData(0,0,64,64).data;let s=0,n=0;const S=GF.sq2q(quad),I=GF.inv3(S);for(let j=0;j<4096;j++){const X=Math.min(...xs)+(j%64)/64*(Math.max(...xs)-Math.min(...xs)),Y=Math.min(...ys)+(j/64|0)/64*(Math.max(...ys)-Math.min(...ys)),[u,v]=GF.ap(I,X,Y);if(u<.03||v<.06||u>.97||v>.94)continue;s+=lin(d[j*4])*.2126+lin(d[j*4+1])*.7152+lin(d[j*4+2])*.0722;n++}return Math.min(.92,s/Math.max(1,n)/ref*.88)}
Object.assign(GF,{sky,levels,front,reflect,ss});
})();

// the sign itself: text, logo and tubes laid out in millimetres
(()=>{
const FB=`"gf-tcs","Noto Sans TC","PingFang TC","Hiragino Sans","Yu Gothic","Apple SD Gothic Neo","Malgun Gothic","Noto Sans Thai",sans-serif`;
const seg=t=>typeof Intl!='undefined'&&Intl.Segmenter?[...new Intl.Segmenter().segment(t)].map(s=>s.segment):[...t];
const mc=document.createElement('canvas').getContext('2d');
const font=(f,z)=>`${z}px "gf-${f}",${FB}`;
const cjk=t=>/[\u0e00-\u0e7f\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(t);
// a line of text whose capital (or character) height is h millimetres
function line(t,f,h,tr=0){const Z=2000;mc.font=font(f,Z);const s=seg(t),m=mc.measureText(cjk(t)?t:'H'),asc=m.actualBoundingBoxAscent,des=cjk(t)?m.actualBoundingBoxDescent:0,k=h/(asc+des),z=Z*k,sp=tr*h;let w=mc.measureText(t).width*k+sp*(s.length-1);const ink=mc.measureText(t);return{t,f,z,h,w,sp,asc:asc*k,des:des*k,s,l:ink.actualBoundingBoxLeft*k,up:ink.actualBoundingBoxAscent*k,dn:ink.actualBoundingBoxDescent*k}}
function put(x,L,X,base,stroke){x.font=font(L.f,L.z);x.textBaseline='alphabetic';x.textAlign='left';const op=(t,a)=>stroke?x.strokeText(t,a,base):x.fillText(t,a,base);if(!L.sp){op(L.t,X);return}let a=X;for(const c of L.s){op(c,a);a+=x.measureText(c).width+L.sp}}
// place main line, second line and logo; everything returned in mm relative to the board
function arrange(o,W,H){const it=[];let k=1;for(let go=0;go<2;go++){it.length=0;const A=o.t1&&o.lpos!='only'?line(o.t1,o.f1,o.h1*k,o.tr1):null,B=o.t2&&o.lpos!='only'?line(o.t2,o.f2,o.h1*k*o.k2,o.tr2??.06):null,g=o.h1*k*.42;let tw=0,th=0,bA=0,bB=0,xA=0,xB=0;
  if(A&&B&&o.pos2=='right'){tw=A.w+g*1.4+B.w;th=A.h;bA=A.asc;xB=A.w+g*1.4;bB=(A.h-B.h)/2+B.asc}else if(A||B){tw=Math.max(A?A.w:0,B?B.w:0);const top=o.pos2=='above'?B:A,bot=o.pos2=='above'?A:B;let y=0;for(const L of[top,bot]){if(!L)continue;if(y)y+=g+(L==bot&&top?Math.max(0,(top.dn-top.des)*.6):0);const b=y+L.asc;if(L==A){bA=b;xA=(tw-A.w)/2}else{bB=b;xB=(tw-B.w)/2}y+=L.h}th=y}
  let lw=0,lh=0,gw=tw,gh=th,tx=0,ty=0,lx=0,ly=0;if(o.logo&&o.lpos){lh=o.lpos=='only'?o.h1*k*1.6*o.lk:(th||o.h1*k)*1.25*o.lk;lw=lh*o.logo.width/o.logo.height;const q=o.h1*k*.5;if(o.lpos=='only'){gw=lw;gh=lh}else if(o.lpos=='top'){lh=o.h1*k*1.1*o.lk;lw=lh*o.logo.width/o.logo.height;gw=Math.max(tw,lw);gh=lh+q+th;lx=(gw-lw)/2;tx=(gw-tw)/2;ty=lh+q}else{gw=tw+q+lw;gh=Math.max(th,lh);ty=(gh-th)/2;ly=(gh-lh)/2;if(o.lpos=='right')lx=tw+q;else tx=lw+q}}
  const lim=(o.panel||o.type==0)?[W*.95,H*.9]:[W*1.3,H*1.6];const r=Math.min(1,lim[0]/Math.max(1,gw),lim[1]/Math.max(1,gh));if(go==0&&r<.999){k=r;continue}
  const X=(W-gw)/2+(o.ox||0),Y=(H-gh)/2+(o.oy||0);return{A,B,X,Y,gw,gh,k,xA:X+tx+xA,bA:Y+ty+bA,xB:X+tx+xB,bB:Y+ty+bB,logo:lw?[X+lx,Y+ly,lw,lh]:null}}}
const mixw=(c,a)=>{const n=parseInt(c.slice(1),16),f=v=>Math.round(v+(255-v)*a);return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};
// one tube along the middle of every stroke
function thin(cv){const w=cv.width,h=cv.height,d=cv.getContext('2d').getImageData(0,0,w,h).data,m=new Uint8Array(w*h);let act=[];for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){const i=y*w+x;if(d[i*4+3]>127){m[i]=1;act.push(i)}}
 const N=[-w,-w+1,1,w+1,w,w-1,-1,-w-1];for(let it=0;it<200;it++){let ch=0;for(const st of[0,1]){const del=[];for(const i of act){if(!m[i])continue;const p=N.map(k=>m[i+k]);let b=0,a=0;for(let j=0;j<8;j++){b+=p[j];if(!p[j]&&p[(j+1)%8])a++}if(b<2||b>6||a!=1)continue;if(st?(p[0]&&p[2]&&p[6])||(p[0]&&p[4]&&p[6]):(p[0]&&p[2]&&p[4])||(p[2]&&p[4]&&p[6]))continue;del.push(i)}for(const i of del)m[i]=0;ch+=del.length}act=act.filter(i=>m[i]);if(!ch)break}
 // prune short spurs
 const nb=i=>N.filter(k=>m[i+k]).map(k=>i+k),spur=Math.max(4,h*.02|0);for(let r=0;r<2;r++){for(const e of act){if(!m[e]||nb(e).length!=1)continue;const path=[e];let cur=e,prev=-1;while(path.length<=spur){const n=nb(cur).filter(j=>j!=prev&&!path.includes(j));if(n.length!=1)break;prev=cur;cur=n[0];path.push(cur);if(nb(cur).length>2){path.pop();for(const p of path)m[p]=0;break}}}act=act.filter(i=>m[i])}
 const S=new Map;for(const i of act){let fr=[i],seen=new Set([i]),sx=0,sy=0,n=0;for(let s=0;s<6;s++){const nx=[];for(const j of fr){sx+=j%w;sy+=j/w|0;n++;for(const q of nb(j))if(!seen.has(q)){seen.add(q);nx.push(q)}}fr=nx}S.set(i,nb(i).length==1?[i%w,i/w|0]:[sx/n,sy/n])}
 const L=[];for(const i of act)for(const j of nb(i))if(j>i)L.push([S.get(i),S.get(j)]);return L}
// draw the art for the engine. returns canvas + geometry
function draw(o,pl,TW=2048){const mg=pl.h*.7,W=pl.w,H=pl.h,s=TW/(W+2*mg),cv=document.createElement('canvas');cv.width=TW;cv.height=Math.max(8,Math.round((H+2*mg)*s));const x=cv.getContext('2d'),g=arrange(o,W,H);x.setTransform(s,0,0,s,mg*s,mg*s);
 const tube=Math.max(9,Math.min(22,(o.h1*g.k)*.052));
 if(o.type==3){for(const[L,X,b,c]of[[g.A,g.xA,g.bA,o.c1],[g.B,g.xB,g.bB,o.c2]]){if(!L)continue;const t=L==g.B?Math.max(7,tube*.62):tube;let P=null;if(o.single){const q=Math.min(1,520/((L.up+L.dn+40)*1)),c2=document.createElement('canvas');c2.width=Math.ceil((L.w+L.l+60)*q);c2.height=Math.ceil((L.up+L.dn+40)*q);const y=c2.getContext('2d',{willReadFrequently:true});y.setTransform(q,0,0,q,(20+Math.max(0,L.l))*q,(20+L.up)*q);put(y,L,0,0);P=thin(c2).map(e=>e.map(([a,d])=>[a/q-20-Math.max(0,L.l)+X,d/q-20-L.up+b]))}
   x.lineJoin=x.lineCap='round';for(const[k,a]of[[1,0],[.8,.10],[.6,.28],[.40,.5],[.22,.72]]){x.strokeStyle=mixw(c,a);x.lineWidth=t*k;if(P){x.beginPath();for(const[p,r]of P){x.moveTo(...p);x.lineTo(...r)}x.stroke()}else put(x,L,X,b,1)}}
  if(g.logo)x.drawImage(o.logo,...g.logo)}
 else{x.fillStyle=o.c1;if(g.A)put(x,g.A,g.xA,g.bA);x.fillStyle=o.c2;if(g.B)put(x,g.B,g.xB,g.bB);if(g.logo)x.drawImage(o.logo,...g.logo)}
 return{cv,mg,g,s,tube}}
const LED={warm:[1,.80,.55],soft:[1,.90,.74],white:[1,.98,.95],cool:[.86,.94,1]};
const lin=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255].map(v=>Math.pow(v/255,2.2))};
// numbers the shader wants
function params(o,pl,D,X){const box=o.type==0,p=box||o.panel,zp=box?(o.depth||120):p?25:0,st=o.type==2?40:o.type==3?22:8;return{h1:pl.h1,h2:pl.h2,h3:pl.h3,v:pl.v,R:[pl.w,pl.h,D.mg,D.cv.width],P:[0,0,pl.w,pl.h],panC:lin(o.pc),panOn:p?1:0,sideC:lin(o.sc||'#2b2d2d'),ledC:o.type==3?[1,1,1]:LED[o.led]||LED.soft,typ:o.type,zp,zs:box?zp:zp+st,zt:box?zp:o.type==3?zp+34:zp+st+(o.type==2?45:o.depth||75),so:o.type==2?52:o.type==3?46:40,ref:X.ref,grain:X.grain,bright:o.bright??1,opaque:box&&o.dark?1:0,cover:!p&&o.cover?1:0,shift:o.cover==2?pl.h*1.02:-pl.h*1.02}}
// outlines: marching squares on the alpha channel, joined into closed paths
function trace(cv,k=1,eps=.35){const w=cv.width,h=cv.height,d=cv.getContext('2d').getImageData(0,0,w,h).data,a=(x,y)=>x<0||y<0||x>=w||y>=h?0:d[(y*w+x)*4+3]/255,nx=new Map,key=(x,y)=>Math.round(x*1e5)+','+Math.round(y*1e5);
 for(let y=-1;y<h;y++)for(let x=-1;x<w;x++){const A=a(x,y),B=a(x+1,y),C=a(x+1,y+1),D=a(x,y+1),c=(A>.5)|(B>.5)<<1|(C>.5)<<2|(D>.5)<<3;if(!c||c==15)continue;const f=(p,q)=>(.5-p)/(q-p),T=[x+f(A,B),y],R=[x+1,y+f(B,C)],U=[x+f(D,C),y+1],L=[x,y+f(A,D)],E=[[],[[L,T]],[[T,R]],[[L,R]],[[R,U]],[[L,T],[R,U]],[[T,U]],[[L,U]],[[U,L]],[[U,T]],[[T,R],[U,L]],[[U,R]],[[R,L]],[[R,T]],[[T,L]],[]][c];for(const[p,q]of E)nx.set(key(...p),[q,p])}
 const out=[];while(nx.size){const[k0,[q0,p0]]=nx.entries().next().value;let path=[p0],cur=q0;nx.delete(k0);for(;;){path.push(cur);const n=nx.get(key(...cur));if(!n)break;nx.delete(key(...cur));cur=n[0]}if(path.length>8)out.push(simp(path,eps).map(([x,y])=>[(x+.5)*k,(y+.5)*k]))}return out}
function simp(P,e){const n=P.length,keep=new Uint8Array(n);let far=0,fd=0;for(let i=1;i<n;i++){const d=(P[i][0]-P[0][0])**2+(P[i][1]-P[0][1])**2;if(d>fd){fd=d;far=i}}keep[0]=keep[far]=keep[n-1]=1;const st=[[0,far],[far,n-1]];while(st.length){const[a,b]=st.pop();let m=0,k=0;const[ax,ay]=P[a],dx=P[b][0]-ax,dy=P[b][1]-ay,l=Math.hypot(dx,dy)||1;for(let i=a+1;i<b;i++){const d=Math.abs((P[i][0]-ax)*dy-(P[i][1]-ay)*dx)/l;if(d>m){m=d;k=i}}if(m>e){keep[k]=1;st.push([a,k],[k,b])}}return P.filter((_,i)=>keep[i])}
Object.assign(GF,{line,put,arrange,draw,params,trace,seg,LED,fontCss:font,cjk,lin});
})();

// files to hand over: PDF writer, proposal, sign-off sheet, paper letter, outline
(()=>{
const enc=new TextEncoder,b64=u=>Uint8Array.from(atob(u.split(',')[1]),c=>c.charCodeAt(0));
// pages: {w,h (pt), jpg:dataURL} or {w,h, ops:string}
function pdf(pages){const P=[],off=[];let n=0;const add=(...x)=>{for(const c of x){const u=typeof c=='string'?enc.encode(c):c;P.push(u);n+=u.length}},obj=(i,...x)=>{off[i]=n;add(`${i} 0 obj\n`,...x,'\nendobj\n')};add('%PDF-1.4\n%\xE2\xE3\n');let id=4;const kids=[];
 obj(3,'<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>');
 for(const p of pages){const a=id++,c=id++,r=p.jpg?id++:0;kids.push(a);let ops=p.ops||'';if(r)ops=`q ${p.w} 0 0 ${p.h} 0 0 cm /I Do Q\n`+ops;const o=enc.encode(ops);obj(a,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${p.w} ${p.h}]/Contents ${c} 0 R/Resources<</Font<</F 3 0 R>>${r?`/XObject<</I ${r} 0 R>>`:''}>>>>`);obj(c,`<</Length ${o.length}>>stream\n`,o,'\nendstream');if(r){const j=b64(p.jpg);obj(r,`<</Type/XObject/Subtype/Image/Width ${p.iw}/Height ${p.ih}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>stream\n`,j,'\nendstream')}}
 obj(2,`<</Type/Pages/Count ${kids.length}/Kids[${kids.map(k=>k+' 0 R').join(' ')}]>>`);obj(1,'<</Type/Catalog/Pages 2 0 R>>');const x=n;add(`xref\n0 ${id}\n0000000000 65535 f \n`+Array.from({length:id-1},(_,i)=>String(off[i+1]).padStart(10,'0')+' 00000 n \n').join('')+`trailer<</Size ${id}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);return new Blob(P,{type:'application/pdf'})}
const save=(b,n)=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)};
const UI='"Hanken Grotesk","Bricolage Grotesque","PingFang TC","Microsoft JhengHei","Noto Sans TC","Hiragino Sans","Yu Gothic","Apple SD Gothic Neo","Malgun Gothic","Noto Sans Thai","Leelawadee UI",sans-serif';
const HD='"Bricolage Grotesque",'+UI;
function wrap(x,t,w){const out=[];for(const par of String(t).split('\n')){let l='';const parts=/[\u3040-\u9fff\uac00-\ud7af\u0e00-\u0e7f]/.test(par)?(Intl.Segmenter?[...new Intl.Segmenter(document.documentElement.lang||'en',{granularity:'word'}).segment(par)].map(s=>s.segment):[...par]):par.split(/(?<= )/);for(const p of parts){if(l&&x.measureText(l+p.trimEnd()).width>w){out.push(l.trimEnd());l=p.trimStart()}else l+=p}out.push(l)}return out}
const text=(x,t,X,Y,o={})=>{x.font=`${o.b||400} ${o.z||34}px ${o.h?HD:UI}`;x.fillStyle=o.c||'#17201e';x.textAlign=o.a||'left';x.textBaseline='alphabetic';let y=Y;const L=o.w?wrap(x,t,o.w):[t];for(const l of L.slice(0,o.max||99)){x.fillText(l,X,y);y+=(o.lh||1.42)*(o.z||34)}return y};
const cover=(x,im,X,Y,w,h,fx=.5,fy=.5)=>{const k=Math.max(w/im.width,h/im.height),sw=w/k,sh=h/k;x.drawImage(im,(im.width-sw)*fx,(im.height-sh)*fy,sw,sh,X,Y,w,h)};
const arrow=(x,a,b,c,lw,off)=>{const d=Math.atan2(b[1]-a[1],b[0]-a[0]),n=[-Math.sin(d),Math.cos(d)],p=[a[0]+n[0]*off,a[1]+n[1]*off],q=[b[0]+n[0]*off,b[1]+n[1]*off];x.strokeStyle=x.fillStyle=c;x.lineWidth=lw;x.lineCap='butt';x.beginPath();x.moveTo(...p);x.lineTo(...q);for(const[u,v]of[[a,p],[b,q]]){const e=Math.sign(off)*lw*4;x.moveTo(u[0]+n[0]*Math.sign(off)*lw*2,u[1]+n[1]*Math.sign(off)*lw*2);x.lineTo(v[0]+n[0]*e,v[1]+n[1]*e)}x.stroke();for(const[u,s]of[[p,1],[q,-1]]){x.beginPath();x.moveTo(...u);const L=lw*7;x.lineTo(u[0]+s*Math.cos(d-.32)*L,u[1]+s*Math.sin(d-.32)*L);x.lineTo(u[0]+s*Math.cos(d+.32)*L,u[1]+s*Math.sin(d+.32)*L);x.fill()}return[(p[0]+q[0])/2,(p[1]+q[1])/2,d]};
// one character at its true size, tiled over A4 or Letter sheets
function paper(paths,wMM,hMM,info,pap){const mm=72/25.4,[PW,PH]=pap=='letter'?[215.9,279.4]:[210,297],m=12,ov=10,uw=PW-2*m,uh=PH-2*m-8,nx=Math.max(1,Math.ceil((wMM-ov)/(uw-ov))),ny=Math.max(1,Math.ceil((hMM-ov)/(uh-ov))),gx=(nx*(uw-ov)+ov-wMM)/2,gy=(ny*(uh-ov)+ov-hMM)/2,pages=[],esc=s=>s.replace(/[^\x20-\x7e]/g,'').replace(/[()\\]/g,'\\$&');
 for(let r=0;r<ny;r++)for(let c=0;c<nx;c++){const ox=c*(uw-ov)-gx,oy=r*(uh-ov)-gy,X=v=>((v-ox+m)*mm).toFixed(2),Y=v=>((PH-m-(v-oy))*mm).toFixed(2);let hit=false;for(const p of paths)for(const[a,b]of p)if(a>=ox&&a<=ox+uw&&b>=oy&&b<=oy+uh){hit=true;break}
  let o=`q ${(m*mm).toFixed(2)} ${((m+8)*mm).toFixed(2)} ${(uw*mm).toFixed(2)} ${(uh*mm).toFixed(2)} re W n .88 .91 .9 rg 0 .1 0 RG .5 w\n`;for(const p of paths){p.forEach(([a,b],i)=>o+=`${X(a)} ${Y(b)} ${i?'l':'m'} `);o+='h\n'}o+='B*\nQ\n';
  o+='.4 G .3 w [3 3] 0 d ';if(c<nx-1)o+=`${((PW-m-ov)*mm).toFixed(2)} ${((m+8)*mm).toFixed(2)} m ${((PW-m-ov)*mm).toFixed(2)} ${((PH-m)*mm).toFixed(2)} l S `;if(r<ny-1)o+=`${(m*mm).toFixed(2)} ${((m+8+ov)*mm).toFixed(2)} m ${((PW-m)*mm).toFixed(2)} ${((m+8+ov)*mm).toFixed(2)} l S `;o+='[] 0 d 0 G\n';
  const by=(m)*mm,bx=(PW-m-100)*mm;o+=`.8 w ${bx.toFixed(2)} ${by.toFixed(2)} m ${(bx+100*mm).toFixed(2)} ${by.toFixed(2)} l ${bx.toFixed(2)} ${(by-4).toFixed(2)} m ${bx.toFixed(2)} ${(by+4).toFixed(2)} l ${(bx+100*mm).toFixed(2)} ${(by-4).toFixed(2)} m ${(bx+100*mm).toFixed(2)} ${(by+4).toFixed(2)} l S\n`;
  const nm=(R,C)=>String.fromCharCode(65+R)+(C+1),tx=(t,a,b,z=9)=>`BT 0 g /F ${z} Tf ${(a*mm).toFixed(2)} ${(b*mm).toFixed(2)} Td (${t}) Tj ET\n`,cr=(a,b)=>`.6 w ${((a-5)*mm).toFixed(2)} ${(b*mm).toFixed(2)} m ${((a+5)*mm).toFixed(2)} ${(b*mm).toFixed(2)} l ${(a*mm).toFixed(2)} ${((b-5)*mm).toFixed(2)} m ${(a*mm).toFixed(2)} ${((b+5)*mm).toFixed(2)} l S\n`;
  const xs=[],ys=[];if(c>0)xs.push(m+ov);if(c<nx-1)xs.push(PW-m-ov);if(r>0)ys.push(PH-m-ov);if(r<ny-1)ys.push(m+8+ov);for(const a of xs)for(const b of ys)o+=cr(a,b);
  if(c<nx-1)o+=tx(nm(r,c+1)+' >',PW-m-9,PH/2);if(c>0)o+=tx('< '+nm(r,c-1),m+1,PH/2);if(r<ny-1)o+=tx(nm(r+1,c)+' v',PW/2-4,m+10.5);if(r>0)o+=tx('^ '+nm(r-1,c),PW/2-4,PH-m-5);
  {const q=Math.min(7,28/nx,34/ny),X0=PW-m-nx*q-2,Y0=PH-m-3;o+='.3 w ';for(let R=0;R<ny;R++)for(let C=0;C<nx;C++)o+=`${R==r&&C==c?'0 .35 .3 rg':'1 g'} ${((X0+C*q)*mm).toFixed(2)} ${((Y0-(R+1)*q)*mm).toFixed(2)} ${(q*mm).toFixed(2)} ${(q*mm).toFixed(2)} re B\n`;o+='.5 w 0 g ';for(const p of paths){const K=q/(uw-ov);o+='';p.forEach(([a,b],i)=>o+=`${((X0+(a+gx)*K)*mm).toFixed(2)} ${((Y0-(b+gy)*(q/(uh-ov)))*mm).toFixed(2)} ${i?'l':'m'} `);o+='h '}o+='S\n'}
  o+=`BT 0 g /F 9 Tf ${(m*mm).toFixed(2)} ${(by-2).toFixed(2)} Td (${esc(`${String.fromCharCode(65+r)}${c+1}  of ${ny} x ${nx}   ${info}`)}) Tj ET BT /F 7 Tf ${bx.toFixed(2)} ${(by+6).toFixed(2)} Td (100 mm. Print at 100%. If this bar is not 100 mm, the letter is not true size.) Tj ET\n`;
  pages.push({w:+(PW*mm).toFixed(2),h:+(PH*mm).toFixed(2),ops:o,hit})}
 return{pages:pages.filter(p=>p.hit),nx,ny}}
const svg=(paths,w,h)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w.toFixed(1)}mm" height="${h.toFixed(1)}mm" viewBox="0 0 ${w.toFixed(1)} ${h.toFixed(1)}"><path fill="none" stroke="#000" stroke-width=".25" d="${paths.map(p=>'M'+p.map(([a,b])=>a.toFixed(2)+' '+b.toFixed(2)).join('L')+'Z').join('')}"/></svg>`;
Object.assign(GF,{pdf,save,textAt:text,cover,arrow,paper,svg,wrap,UI,HD});
})();

(()=>{
const T=window.T,$=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),el=(h)=>{const d=document.createElement('template');d.innerHTML=h.trim();return d.content.firstChild};
const BASE=window.BASE||'';const SHOP=window.SHOP||{};let paid=!!window.FULL;try{if(localStorage['gf.key'])paid=true}catch(e){}
const FONTS=[['playfair','Playfair'],['spartan','Spartan'],['anton','Anton'],['bebas','Bebas'],['slab','Slab'],['righteous','Righteous'],['fredoka','Fredoka'],['pacifico','Pacifico'],['abril','Abril'],['vietnam','Be Vietnam'],['tcs','黑體'],['tcr','明體'],['dela','デラ'],['yusei','油性マジック'],['bhs','검은고딕'],['jua','주아'],['kanit','คณิต'],['chonburi','ชลบุรี'],['itim','ไอติม']];
{const g={'zh-Hant':['tcs','tcr','yusei'],ja:['dela','yusei','tcr'],ko:['bhs','jua'],th:['kanit','itim','chonburi'],vi:['vietnam']}[document.documentElement.lang]||[];FONTS.sort((a,b)=>(g.includes(b[0])?1:0)-(g.includes(a[0])?1:0))}
const own=[];
const D0={type:1,t1:'',t2:'',f1:'spartan',f2:'spartan',h1:300,k2:.34,c1:'#fff4e0',c2:'#fff4e0',tr1:0,tr2:.12,pos2:'below',ox:0,oy:0,led:'soft',bright:1,panel:false,pc:'#20382f',sc:'#2b2d2d',cover:0,single:true,dark:false,logo:null,lpos:'',lk:1,mono:false};
const SAMPLES=window.SAMPLES;
const S={hour:.66,on:true,step:'photo',n:0,opts:[],wins:[],auto:true,sky:true,brush:null,mode:'front',bs:36,ref:null,refMM:0,person:null,job:{},unit:document.documentElement.lang=='en'&&(navigator.language||'').startsWith('en-US')?'in':'cm',hMM:700};
let E,pl,D,L,lv={ref:.8,grain:.01},skyM=null,photo=null,wallR=.6,busy=0;
const cv=$('#c'),stage=$('#s'),sv=$('#o');
const o=()=>S.opts[S.n];
try{E=new GF.Engine(cv)}catch(e){$('#er').hidden=false;return}
/* ---------- photo ---------- */
const canvasOf=(src,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(src,0,0,w,h);return c};
async function setPhoto(src,pre){busyOn();await tick();const k=Math.min(1,Math.min(E.max,2800)/Math.max(src.width,src.height));photo=canvasOf(src,Math.round(src.width*k),Math.round(src.height*k));E.setPhoto(photo);const s=GF.sky(photo);skyM=s.mask;lv=GF.levels(photo,s.share>.004?skyM:null);const W=photo.width,H=photo.height;S.brush=canvasOf(photo,W,H);S.brush.getContext('2d').clearRect(0,0,W,H);S.skyC=canvasOf(photo,W,H);S.skyC.getContext('2d').clearRect(0,0,W,H);
 S.wins=[];S.ref=null;S.refMM=0;S.measured=false;S.person=null;S.auto=true;stage.style.setProperty('--ar',W/H);sv.setAttribute('viewBox',`0 0 ${W} ${H}`);
 if(pre){const q=W/1600,m=a=>a.map(v=>v*q);S.quad=pre.quad.map(m);S.hMM=pre.h;S.wins=pre.win.map(([k,...a])=>({lit:k=='L',q:a.map(m)}));if(pre.ref){S.ref=pre.ref.map(m);S.refMM=pre.refMM;S.measured=true}for(const p of pre.solid||[]){const x=S.brush.getContext('2d');x.fillStyle='#0f0';x.beginPath();p.forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](a*q,b*q));x.fill()}}
 else{S.quad=[[.25,.36],[.75,.36],[.75,.5],[.25,.5]].map(([a,b])=>[a*W,b*H]);S.hMM=700}
 plane();if(pre?.refMM)measure(true);zones();front();stage.classList.remove('wait');fitStage();busyOff()}
const tick=()=>new Promise(r=>setTimeout(r,30));
const busyOn=()=>{busy++;stage.classList.add('busy')},busyOff=()=>{if(--busy<=0){busy=0;stage.classList.remove('busy')}};
const mk=()=>GF.plane(S.quad,photo.width,photo.height,S.hMM,S.f35?S.f35*Math.hypot(photo.width,photo.height)/43.27:0);
function plane(){pl=mk();wallR=GF.reflect(photo,S.quad,lv.ref);art()}
function measure(keep){if(!S.ref||!S.refMM)return;const[a,b]=S.ref.map(p=>pl.from(...p)),d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(!(d>1))return;const k=S.refMM/d;S.hMM*=k;S.measured=true;if(!keep)for(const q of S.opts){q.h1*=k;q.ox*=k;q.oy*=k}pl=mk()}
function zones(){const W=photo.width,H=photo.height,z=document.createElement('canvas');z.width=W;z.height=H;const x=z.getContext('2d',{willReadFrequently:true});for(const w of S.wins){x.fillStyle=w.lit?'#f00':'#0f0';x.beginPath();w.q.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.fill()}const d=x.getImageData(0,0,W,H),p=d.data,b=S.skyC.getContext('2d').getImageData(0,0,W,H).data;for(let i=0;i<W*H;i++){let s=skyM[i];const a=b[i*4+3];if(a>20)s=b[i*4+2]>128?Math.max(s,a):Math.min(s,255-a);p[i*4+2]=p[i*4]||p[i*4+1]?0:s;p[i*4+3]=255}x.putImageData(d,0,0);E.up('zones',z);draw()}
function front(){const r=GF.front(photo,S.quad,S.brush,S.auto),c=document.createElement('canvas');c.width=photo.width;c.height=photo.height;S.rough=r.rough&&S.auto;if(S.rough){const q=GF.front(photo,S.quad,S.brush,false);c.getContext('2d').putImageData(q.img,q.x,q.y)}else c.getContext('2d').putImageData(r.img,r.x,r.y);E.up('front',c);S.frontC=c;const m=$('#rough');if(m)m.hidden=!S.rough;draw()}
/* ---------- sign ---------- */
async function fonts(q){await Promise.all([q.t1&&document.fonts.load(`80px "gf-${q.f1}"`,q.t1),q.t2&&document.fonts.load(`80px "gf-${q.f2}"`,q.t2)].filter(Boolean)).catch(()=>{})}
let artT=0;async function art(){const id=++artT;const q=o();if(!q||!pl)return;await fonts(q);if(id!=artT)return;D=GF.draw(q,pl);E.setArt(D.cv);L=GF.params(q,pl,D,lv);draw();readout()}
/* ---------- draw ---------- */
let want=0,ql=1;function draw(){if(want)return;want=requestAnimationFrame(()=>{want=0;if(!L||!photo)return;const w=Math.round(Math.min(photo.width,Math.max(320,stage.clientWidth*Math.min(2,devicePixelRatio||1)),1800)*ql),t=performance.now();E.render(S.peek?null:L,S.peek?0:S.hour,{w,off:!S.on,sky:S.sky});E.g.flush();const d=performance.now()-t;if(moving&&d>70&&ql>.5)ql=Math.max(.45,ql*.8);overlay()})}
let moving=false,mt=0;function live(){moving=true;clearTimeout(mt);mt=setTimeout(()=>{moving=false;if(ql<1){ql=1;draw()}},260)}
const fitStage=()=>draw();addEventListener('resize',fitStage);
const P=(x,y)=>pl.to(x,y);
/* ---------- overlay ---------- */
const HUM=[[0,-1700],[62,-1690],[98,-1640],[104,-1575],[88,-1515],[60,-1480],[62,-1445],[150,-1415],[215,-1380],[245,-1290],[262,-1120],[272,-960],[268,-820],[232,-815],[222,-960],[196,-1130],[178,-1190],[172,-1020],[182,-880],[176,-640],[160,-420],[150,-200],[146,-70],[190,-25],[186,0],[92,0],[78,-60],[62,-420],[30,-800],[0,-850]];
const human=(X,Y)=>[...HUM.map(([a,b])=>P(X+a,Y+b)),...HUM.slice(1,-1).reverse().map(([a,b])=>P(X-a,Y+b))];
function overlay(){if(!photo)return;const W=photo.width,k=W/stage.clientWidth,h=[];const pt=a=>a.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ');const st=S.step;
 if(st=='photo'&&!S.peek){h.push(`<polygon class="qd" points="${pt(S.quad)}" vector-effect="non-scaling-stroke"/>`);S.quad.forEach((p,i)=>h.push(`<g class="hd" data-h="q${i}" tabindex="0" role="slider" aria-label="${T.corner} ${i+1}" aria-valuetext=" " transform="translate(${p}) scale(${k})"><circle r="22" class="hit"/><circle r="10"/><path d="M-4 0H4M0-4V4"/></g>`))}
 if(st=='street')S.wins.forEach((w,i)=>{h.push(`<polygon class="wn ${w.lit?'lit':''}" points="${pt(w.q)}" vector-effect="non-scaling-stroke"/>`);const c=w.q[1];h.push(`<g class="wx" data-x="${i}" role="button" tabindex="0" aria-label="${T.del}" transform="translate(${c}) scale(${k})"><circle r="12"/><path d="M-4-4 4 4M4-4-4 4"/></g>`)});
 if(st=='street'&&S.tmp)h.push(`<polygon class="wn lit" points="${pt(S.tmp)}" vector-effect="non-scaling-stroke"/>`);
 if(st=='size'){if(!S.ref){const w=pl.w;S.ref=[P(0,pl.h*1.06),P(w,pl.h*1.06)]}const[a,b]=S.ref;h.push(`<line class="rf2" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" vector-effect="non-scaling-stroke"/><line class="rf" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" vector-effect="non-scaling-stroke"/>`);S.ref.forEach((p,i)=>h.push(`<g class="hd" data-h="r${i}" tabindex="0" role="slider" aria-label="${T.refEnd} ${i+1}" aria-valuetext=" " transform="translate(${p}) scale(${k})"><circle r="22" class="hit"/><circle r="10"/><path d="M0-4V4"/></g>`))}
 if(S.person)h.push(`<polygon class="hu" data-h="p" points="${pt(human(...S.person))}" vector-effect="non-scaling-stroke"/>`);
 const f=document.activeElement?.dataset?.h;sv.innerHTML=h.join('');if(f)sv.querySelector(`[data-h="${f}"]`)?.focus()}
/* ---------- pointer ---------- */
const pos=e=>{const r=stage.getBoundingClientRect(),k=photo.width/r.width;return[(e.clientX-r.left)*k,(e.clientY-r.top)*k]};
const lp=$('#lp'),lx=lp.getContext('2d');function loupe(p,e){if(!p){lp.hidden=true;return}lp.hidden=false;const k=photo.width/stage.clientWidth,z=60*k/1.6;lx.fillStyle='#111';lx.fillRect(0,0,240,240);lx.drawImage(photo,p[0]-z,p[1]-z,z*2,z*2,0,0,240,240);lx.strokeStyle='#d8ff3e';lx.lineWidth=2;lx.beginPath();lx.moveTo(120,92);lx.lineTo(120,148);lx.moveTo(92,120);lx.lineTo(148,120);lx.stroke();const X=p[0]/k,Y=p[1]/k,w=stage.clientWidth;lp.style.left=(X>w/2?X-150:X+30)+'px';lp.style.top=clamp(Y-60,4,stage.clientHeight-124)+'px'}
let dr=null;
stage.addEventListener('pointerdown',e=>{if(!photo||e.button)return;const h=e.target.closest('[data-h]')?.dataset.h,x=e.target.closest('[data-x]')?.dataset.x,p=pos(e);if(x!=null){S.wins.splice(+x,1);zones();return}
 if(h)dr={h,p,s:h[0]=='q'?S.quad[h[1]].slice():h[0]=='r'?S.ref[h[1]].slice():S.person.slice(),f:pl.from(...p)};
 else if(S.step=='street'&&(S.mode=='lit'||S.mode=='dark')){dr={h:'w',p,f:pl.from(...p)}}
 else if(S.step=='street'){dr={h:'b',p,l:p};dab(p,p)}
 else if(S.step=='sign'&&o()){const f=pl.from(...p),g=D.g;if(f[0]>g.X-80&&f[0]<g.X+g.gw+80&&f[1]>g.Y-80&&f[1]<g.Y+g.gh+80)dr={h:'m',p,f,s:[o().ox,o().oy]}}
 if(dr){try{stage.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()}});
stage.addEventListener('pointermove',e=>{if(S.step=='street'&&photo){const r=stage.getBoundingClientRect(),c=$('#cur');c.hidden=S.mode=='lit'||S.mode=='dark'||e.pointerType=='touch'&&!dr;c.style.cssText=`left:${e.clientX-r.left}px;top:${e.clientY-r.top}px;width:${S.bs}px;height:${S.bs}px`}if(!dr)return;const p=pos(e);live();
 if(dr.h[0]=='q'||dr.h[0]=='r'){const n=[clamp(dr.s[0]+p[0]-dr.p[0],0,photo.width),clamp(dr.s[1]+p[1]-dr.p[1],0,photo.height)];if(dr.h[0]=='q'){const old=S.quad[dr.h[1]];S.quad[dr.h[1]]=n;if(!convex(S.quad))S.quad[dr.h[1]]=old;else{pl=mk();artSoon()}}else S.ref[dr.h[1]]=n;loupe(n);overlay()}
 else if(dr.h=='w'){const f=pl.from(...p),a=dr.f;S.tmp=[[a[0],a[1]],[f[0],a[1]],[f[0],f[1]],[a[0],f[1]]].map(q=>P(...q));dr.ok=Math.abs(p[0]-dr.p[0])*Math.abs(p[1]-dr.p[1])>300;overlay()}
 else if(dr.h=='b'){dab(dr.l,p);dr.l=p}
 else if(dr.h=='m'){const f=pl.from(...p);o().ox=dr.s[0]+f[0]-dr.f[0];o().oy=dr.s[1]+f[1]-dr.f[1];const sn=pl.h*.03;if(Math.abs(o().ox)<sn)o().ox=0;if(Math.abs(o().oy)<sn)o().oy=0;artSoon()}
 else if(dr.h=='p'){const f=pl.from(...p);S.person=[dr.s[0]+f[0]-dr.f[0],dr.s[1]+f[1]-dr.f[1]];overlay()}});
const end=()=>{if(!dr)return;const h=dr.h;loupe(null);if(h[0]=='q'){plane();if(S.measured)measure();front();art()}if(h[0]=='r'&&S.refMM){measure();art();panel()}if(h=='w'){if(dr.ok){const q=S.tmp,xs=q.map(a=>a[0]),ord=q[0][0]>q[1][0]?[q[1],q[0],q[3],q[2]]:q;S.wins.push({lit:S.mode=='lit',q:ord[0][1]>ord[3][1]?[ord[3],ord[2],ord[1],ord[0]]:ord})}S.tmp=null;zones()}if(h=='b'){if(S.mode=='sky')zones();else if(S.mode=='erase'){zones();front()}else front();$('#br').getContext('2d').clearRect(0,0,9999,9999)}dr=null};
stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);stage.addEventListener('pointerleave',()=>$('#cur').hidden=true);
const convex=q=>{let s=0;for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4],c=q[(i+2)%4],z=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(z<=80)return false}return true};
let at=0;const artSoon=()=>{if(at)return;at=requestAnimationFrame(()=>{at=0;art()})};
function dab(a,b){const k=photo.width/stage.clientWidth,go=(c,col,op)=>{const x=c.getContext('2d');x.save();x.globalCompositeOperation=op||'source-over';x.strokeStyle=col;x.lineWidth=S.bs*k;x.lineCap='round';x.beginPath();x.moveTo(...a);x.lineTo(b[0]+.01,b[1]);x.stroke();x.restore()};
 if(S.mode=='front')go(S.brush,'#0f0');else if(S.mode=='thin')go(S.brush,'#f00');else if(S.mode=='sky')go(S.skyC,'#00f');else{go(S.brush,'#00f');go(S.skyC,'#000')}
 const c=$('#br'),r=stage.clientWidth;if(c.width!=r){c.width=r;c.height=stage.clientHeight}const x=c.getContext('2d');x.strokeStyle=S.mode=='sky'?'rgba(120,170,255,.55)':S.mode=='erase'?'rgba(255,90,90,.5)':'rgba(216,255,62,.5)';x.lineWidth=S.bs;x.lineCap='round';x.beginPath();x.moveTo(a[0]/k,a[1]/k);x.lineTo(b[0]/k+.01,b[1]/k);x.stroke()}
sv.addEventListener('keydown',e=>{const h=e.target.dataset?.h,x=e.target.closest('[data-x]')?.dataset.x;if(x!=null&&(e.key=='Enter'||e.key==' ')){S.wins.splice(+x,1);zones();return}if(!h)return;const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;e.preventDefault();const s=(e.shiftKey?12:2);if(h[0]=='q'){const n=S.quad.map(p=>p.slice());n[h[1]][0]+=d[0]*s;n[h[1]][1]+=d[1]*s;if(convex(n)){S.quad=n;plane()}}else if(h[0]=='r'){S.ref[h[1]][0]+=d[0]*s;S.ref[h[1]][1]+=d[1]*s;if(S.refMM){measure();art()}overlay()}});
/* ---------- hour and switch ---------- */
const hr=$('#hr');function night(){document.body.classList.toggle('nt',S.hour>.42);$('#sw').classList.toggle('on',S.on);$('#sw').setAttribute('aria-pressed',S.on);hr.value=S.hour*100;hr.setAttribute('aria-valuetext',S.hour<.2?T.day:S.hour<.72?T.dusk:T.night);$$('#hs button').forEach(b=>b.setAttribute('aria-pressed',Math.abs(+b.dataset.v-S.hour)<.02))}
hr.oninput=()=>{stop();S.hour=hr.value/100;live();night();draw()};
let an=0;function stop(){cancelAnimationFrame(an)}function glide(to,ms=1100){stop();const a=S.hour,t0=performance.now(),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;if(rm||Math.abs(to-a)<.01){S.hour=to;night();draw();return}const f=t=>{const k=clamp((t-t0)/ms,0,1),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;S.hour=a+(to-a)*e;live();night();draw();if(k<1)an=requestAnimationFrame(f)};an=requestAnimationFrame(f)}
$$('#hs button').forEach(b=>b.onclick=()=>glide(+b.dataset.v));
$('#sw').onclick=()=>{S.on=!S.on;click();night();draw()};
let ac;function click(){if(!S.snd)return;try{ac=ac||new(window.AudioContext||webkitAudioContext);const t=ac.currentTime,b=ac.createBuffer(1,ac.sampleRate*.05,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(ac.sampleRate*.004))+Math.sin(i/ac.sampleRate*6283*(S.on?210:160))*Math.exp(-i/(ac.sampleRate*.012))*.7;const s=ac.createBufferSource(),g=ac.createGain();g.gain.value=.22;s.buffer=b;s.connect(g).connect(ac.destination);s.start(t)}catch(e){}}
$('#sn').onclick=()=>{S.snd=!S.snd;$('#sn').setAttribute('aria-pressed',S.snd);if(S.snd)click()};
const pk=$('#pk'),peek=v=>{S.peek=v;pk.setAttribute('aria-pressed',v);draw()};pk.onpointerdown=e=>{e.preventDefault();peek(true)};for(const n of['pointerup','pointerleave','pointercancel'])pk.addEventListener(n,()=>S.peek&&peek(false));pk.onkeydown=e=>{if((e.key==' '||e.key=='Enter')&&!e.repeat){e.preventDefault();peek(!S.peek)}};
/* ---------- units ---------- */
const fmt=mm=>{if(!isFinite(mm))return'';if(S.unit=='in'){const i=mm/25.4;if(i>=36){let f=Math.floor(i/12),r=Math.round(i-f*12);if(r==12){f++;r=0}return`${f}′ ${r}″`}return(i<10?i.toFixed(1):Math.round(i))+'″'}return mm>=1000?(mm/1000).toFixed(2)+' m':(mm/10).toFixed(mm<100?1:0)+' cm'};
const ap=v=>(S.measured?'':'≈ ')+v;
const facts=(q=o(),d=D)=>{const g=d.g;return{board:[pl.w,pl.h],letter:q.h1*g.k,text:[g.gw,g.gh]}};
function readout(){if(!D)return;const f=facts();$('#ro').innerHTML=`<span>${T.board}</span> <b>${ap(fmt(f.board[0]))} × ${fmt(f.board[1])}</b><i></i><span>${T.letterH}</span> <b>${ap(fmt(f.letter))}</b>`;const a=$('#adv');if(a)a.innerHTML=advice();const h=$('#hv');if(h)h.textContent=ap(fmt(f.letter))}
const advice=()=>{const q=o(),r=q.panel?GF.lin(q.pc).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0):wallR,p=Math.max(5,Math.round(r*20)*5);if(q.type!=2)return'';return`<b>${T.wallGives.replace('{p}',p)}</b> ${r<.16?T.wallDark:r<.42?T.wallMid:T.wallPale}`};
/* ---------- panel ---------- */
const sel=(id,v,list)=>`<div class="sg" id="${id}" role="group">${list.map(([k,n])=>`<button data-v="${k}" aria-pressed="${k==v}">${n}</button>`).join('')}</div>`;
const COL=['#fff4e0','#ffd089','#ff5a48','#ff7ab0','#46dcc4','#7fc4ff','#c01c1c','#1d3b6e','#20382f','#3c3a36','#c8a24a','#111514'];
const chips=(id,v)=>`<div class="cs" id="${id}">${COL.map(c=>`<button style="--c:${c}" data-c="${c}" aria-label="${c}" aria-pressed="${c==v}"></button>`).join('')}<label class="cp" style="--c:${v}"><input type="color" value="${v}" aria-label="${T.colour}"></label></div>`;
const fsel=(id,v)=>`<div class="fs" id="${id}" role="group" aria-label="${T.letters}">${[...own,...FONTS].map(([k,n])=>`<button data-f="${k}" aria-pressed="${k==v}" title="${n}">${window.FW?.[k]?`<img src="${BASE}ui/f-${k}.svg" alt="${n}">`:n}</button>`).join('')}<button class="ad" data-f="+">${T.ownFont}</button></div>`;
const rng=(id,l,v,a,b,s=1)=>`<label class="rg"><span>${l}<output id="${id=='h1'?'hv':id+'o'}"></output></span><input type="range" id="${id}" min="${a}" max="${b}" step="${s}" value="${v}"></label>`;
const PN={
photo:()=>`<div class="sm">${SAMPLES.map((s,i)=>`<button data-s="${i}" aria-pressed="${S.sample===i}"><img src="${BASE}ui/s${i}.webp" alt=""><span>${T.samples[i]}</span></button>`).join('')}</div><button class="bg" id="up">${T.usePhoto}</button><p class="nt">${T.stays}</p><h3>${T.mark}</h3><p>${T.markP}</p><button class="nx" data-go="sign">${T.next}</button>`,
sign:()=>{const q=o();return`<div class="ot"><div role="tablist">${S.opts.map((_,i)=>`<button role="tab" data-n="${i}" aria-selected="${i==S.n}">${'ABC'[i]}</button>`).join('')}${S.opts.length<3?`<button id="nw" aria-label="${T.addOpt}">+</button>`:''}</div>${S.opts.length>1?`<button class="lk" id="rm">${T.rmOpt}</button>`:`<span class="nt">${T.optHint}</span>`}</div>
<div class="ty">${T.types.map((n,i)=>`<button data-t="${i}" aria-pressed="${q.type==i}"><img src="${BASE}ui/t${i}.webp" alt=""><span>${n}</span></button>`).join('')}</div>
<label class="tf"><span>${T.name}</span><input id="t1" value="${esc(q.t1)}" maxlength="40" autocomplete="off"></label>${fsel('f1',q.f1)}
${rng('h1',T.letterH,q.h1,pl.h*.12,pl.h*1.25,1)}
<h4>${q.type==3?T.tubeC:q.type==2?T.metalC:T.colour}</h4>${chips('c1',q.c1)}
${q.type==3?sel('single',q.single?1:0,[[1,T.tube1],[0,T.tube2]]):''}
${q.type==0?sel('dark',q.dark?1:0,[[0,T.faceLit],[1,T.faceDark]])+`<h4>${T.panelC}</h4>`+chips('pc',q.pc):`<h4>${T.behind}</h4>${sel('bh',q.panel?'p':q.cover?'c'+q.cover:'w',[['w',T.asIs],['p',T.newPanel],['c1',T.wallUp],['c2',T.wallDown]])}${q.panel?chips('pc',q.pc):''}`}
${q.type==2?`<p class="ad2" id="adv"></p>`:''}
<details ${S.more?'open':''} id="mo"><summary>${T.more}</summary><label class="tf"><span>${T.line2}</span><input id="t2" value="${esc(q.t2)}" maxlength="60" autocomplete="off"></label>${q.t2?fsel('f2',q.f2)+sel('pos2',q.pos2,[['below',T.below],['above',T.above],['right',T.right]])+rng('k2',T.line2size,q.k2,.12,1,.01)+chips('c2',q.c2):''}
${rng('tr1',T.space,q.tr1,-.05,.6,.01)}${q.type!=3?`<h4>${T.led}</h4>${sel('led',q.led,[['warm','2700K'],['soft','3000K'],['white','4000K'],['cool','6500K']])}`:''}${rng('bright',T.bright,q.bright,.3,1.6,.05)}
<h4>${T.logo}</h4>${q.logo?sel('lpos',q.lpos,[['left',T.left],['right',T.right],['top',T.above],['only',T.only]])+rng('lk',T.logoSize,q.lk,.4,2.4,.05)+`<div class="tw">${`<button id="mono" aria-pressed="${q.mono}">${T.mono}</button>`}<button id="lrm">${T.del}</button></div>`:`<button class="tx2" id="lup">${T.addLogo}</button><p class="nt">${T.logoP}</p>`}</details>
<button class="nx" data-go="street">${T.next}</button>`},
street:()=>`<label class="ck"><input type="checkbox" id="auto" ${S.auto?'checked':''}><span><b>${T.wires}</b>${T.wiresP}</span></label><p class="ad2" id="rough" ${S.rough?'':'hidden'}>${T.rough}</p>
<h3>${T.brush}</h3>${sel('mode',S.mode,[['front',T.bSolid],['thin',T.bThin],['sky',T.bSky],['erase',T.bErase]])}${rng('bs',T.brushSize,S.bs,8,120)}
<h3>${T.windows}</h3><p>${T.windowsP}</p>${sel('mode2',S.mode,[['lit',T.wLit],['dark',T.wDark]])}<label class="ck"><input type="checkbox" id="sky" ${S.sky?'checked':''}><span><b>${T.sky}</b>${T.skyP}</span></label><button class="nx" data-go="size">${T.next}</button>`,
size:()=>`<h3>${T.known}</h3><p>${T.knownP}</p><div class="un"><input id="rm1" inputmode="decimal" autocomplete="off" aria-label="${T.length}" value="${S.refMM?(S.unit=='in'?+(S.refMM/25.4).toFixed(2):+(S.refMM/10).toFixed(1)):''}">${sel('unit',S.unit,[['cm','cm'],['in','in']])}</div>
<dl class="ds" id="dl2"></dl><label class="ck"><input type="checkbox" id="per" ${S.person?'checked':''}><span><b>${T.person}</b>${T.personP}</span></label><button class="nx" data-go="send">${T.next}</button>`,
send:()=>`<h3>${T.pics}</h3><div class="tw"><button id="pd">${T.day}</button><button id="pk2">${T.dusk}</button><button id="pn">${T.night}</button></div><p class="nt">${paid?T.picsFull:T.picsFree}</p>
<h3>${T.job}</h3><div class="jb">${['shop','client','site','price'].map(k=>`<label class="tf"><span>${T['j_'+k]}</span><input data-j="${k}" value="${esc(S.job[k]||'')}" maxlength="80"></label>`).join('')}<label class="tf"><span>${T.j_note}</span><textarea data-j="note" rows="2" maxlength="300">${esc(S.job.note||'')}</textarea></label><button class="tx2" id="jl">${S.job.logo?T.shopLogoOk:T.shopLogo}</button></div>
<div class="fl"><button id="pp"><b>${T.proposal}</b><span>${T.proposalP}</span></button><button id="so"><b>${T.signoff}</b><span>${T.signoffP}</span></button><button id="pl"><b>${T.paper}</b><span>${T.paperP}</span></button><button id="sg"><b>${T.outline}</b><span>${T.outlineP}</span></button></div><div class="tw"><button id="sv">${T.save}</button><button id="op">${T.open}</button></div>`};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
function panel(){const b=$('#pb');b.innerHTML=PN[S.step]();$$('#st button').forEach(x=>x.setAttribute('aria-selected',x.dataset.s==S.step));bind();stage.dataset.step=S.step;readout();if(S.step=='size')dims();$$('.fs').forEach(f=>{const b=f.querySelector('[aria-pressed=true]');if(b)f.scrollLeft=b.offsetLeft-60});overlay()}
function dims(){const f=facts();$('#dl2').innerHTML=[[T.board,`${ap(fmt(f.board[0]))} × ${fmt(f.board[1])}`],[T.lettering,`${ap(fmt(f.text[0]))} × ${fmt(f.text[1])}`],[T.letterH,ap(fmt(f.letter))],[T.camera,ap(fmt(pl.dist))]].map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}
$('#st').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.s)};
function go(s){S.step=s;if(s=='street'&&S.hour<.3)glide(.6);if(s=='photo'&&S.hour>.3&&!S.first)glide(0);S.first=false;panel()}
const on=(id,f,ev='click')=>$(id)?.addEventListener(ev,f);
const grp=(id,f)=>on(id,e=>{const b=e.target.closest('button[data-v]');if(b){f(b.dataset.v);panel()}});
const pick=(acc,f)=>{const i=document.createElement('input');i.type='file';i.accept=acc;i.id='fi';i.hidden=true;$('#fi')?.remove();document.body.append(i);i.onchange=()=>i.files[0]&&f(i.files[0]);i.click()};
function colour(id,k){const c=$(id);if(!c)return;c.onclick=e=>{const b=e.target.closest('[data-c]');if(b){o()[k]=b.dataset.c;if(k=='c1'&&o().c2==o()._c)o().c2=b.dataset.c;o()._c=o().c1;art();panel()}};const i=c.querySelector('input');i.oninput=()=>{o()[k]=i.value;i.parentNode.style.setProperty('--c',i.value);artSoon()}}
function slide(id,k,obj=o){const i=$('#'+id);if(!i)return;const out=$('#'+id+'o'),sh=()=>{if(!out)return;const v=+i.value;out.textContent=id=='bs'?'':Math.round(v*100)+'%'};sh();i.oninput=()=>{obj()[k]=+i.value;sh();live();obj==o?artSoon():0}}
function bind(){const q=o();$$('#pb [data-go]').forEach(b=>b.onclick=()=>{go(b.dataset.go);if(innerWidth<1000)$('#st').scrollIntoView({block:'nearest'})});
 if(S.step=='photo'){$$('#pb [data-s]').forEach(b=>b.onclick=()=>sample(+b.dataset.s));on('#up',()=>pick('image/*',file))}
 if(S.step=='sign'){$$('[data-n]').forEach(b=>b.onclick=()=>{S.n=+b.dataset.n;art();panel()});on('#nw',()=>{S.opts.push({...q,type:(q.type+1)%4});S.n=S.opts.length-1;preset(o());art();panel()});on('#rm',()=>{S.opts.splice(S.n,1);S.n=Math.max(0,S.n-1);art();panel()});
  $$('[data-t]').forEach(b=>b.onclick=()=>{const t=+b.dataset.t;if(t!=q.type){q.type=t;preset(q)}if(!S.on){S.on=true;night()}if(S.hour<.4)glide(.66);art();panel()});
  for(const k of['t1','t2'])on('#'+k,e=>{const had=!!q[k];q[k]=e.target.value;guess(q,k);artSoon();if(k=='t2'&&had!=!!q[k]){const p=e.target.selectionStart;S.more=true;panel();const n=$('#t2');n.focus();n.setSelectionRange(p,p)}},'input');
  for(const k of['f1','f2'])on('#'+k,e=>{const b=e.target.closest('[data-f]');if(!b)return;if(b.dataset.f=='+')return pick('.ttf,.otf,.woff,.woff2',f=>ownFont(f,k));q[k]=b.dataset.f;const s=$('#'+k).scrollLeft;art();panel();$('#'+k).scrollLeft=s});
  slide('h1','h1');$('#h1').oninput=e=>{q.h1=+e.target.value;live();artSoon()};slide('k2','k2');slide('tr1','tr1');slide('bright','bright');slide('lk','lk');colour('#c1','c1');colour('#c2','c2');colour('#pc','pc');
  grp('#single',v=>{q.single=v=='1';art()});grp('#dark',v=>{q.dark=v=='1';art()});grp('#bh',v=>{q.panel=v=='p';q.cover=v[0]=='c'?+v[1]:0;art()});grp('#pos2',v=>{q.pos2=v;art()});grp('#led',v=>{q.led=v;art()});grp('#lpos',v=>{q.lpos=v;art()});on('#mo',()=>S.more=$('#mo').open,'toggle');
  on('#lup',()=>pick('.svg,image/svg+xml,image/png,image/jpeg,image/webp',logo));on('#lrm',()=>{q.logo=q.src=null;q.lpos='';art();panel()});on('#mono',()=>{q.mono=!q.mono;mono(q);art();panel()})}
 if(S.step=='street'){on('#auto',e=>{S.auto=e.target.checked;front()},'change');on('#sky',e=>{S.sky=e.target.checked;draw()},'change');grp('#mode',v=>S.mode=v);grp('#mode2',v=>S.mode=v);$('#bs').oninput=e=>S.bs=+e.target.value}
 if(S.step=='size'){on('#rm1',e=>{const v=parseFloat(e.target.value.replace(',','.'));if(v>0){S.refMM=S.unit=='in'?v*25.4:v*10;measure();art().then(dims)}},'input');grp('#unit',v=>S.unit=v);on('#per',e=>{S.person=e.target.checked?[pl.w*.5,pl.from(...floor())[1]]:null;overlay()},'change')}
 if(S.step=='send'){$$('[data-j]').forEach(i=>i.oninput=()=>S.job[i.dataset.j]=i.value);on('#jl',()=>pick('image/*,.svg',async f=>{S.job.logo=await img(f);panel()}));on('#pd',()=>pic(0));on('#pk2',()=>pic(.6));on('#pn',()=>pic(1));on('#pp',()=>gate(proposal));on('#so',()=>gate(signoff));on('#pl',()=>gate(paperDlg));on('#sg',()=>gate(outline));on('#sv',saveJob);on('#op',()=>pick('.glow,application/json',openJob))}}
const floor=()=>{const b=P(pl.w/2,pl.h*.5);return[b[0],photo.height*.86]};
function preset(q){if(q.type==0){q.pc=GF.lin(q.pc)[1]<.3?'#fbf7ea':q.pc;if(GF.lin(q.c1)[1]>.35)q.c1='#c01c1c'}else if(q.type==1){if(GF.lin(q.c1)[1]<.15)q.c1='#fff4e0';if(q.panel&&GF.lin(q.pc)[1]>.4)q.pc='#20382f'}else if(q.type==2){q.c1='#3c3a36'}else{if(GF.lin(q.c1).every((v,i,a)=>Math.abs(v-a[0])<.25))q.c1='#ff5a48';if(wallR>.3&&!q.panel){q.panel=true;q.pc='#1a2421'}else if(q.panel&&GF.lin(q.pc)[1]>.2)q.pc='#1a2421'}q.c2=q.c1;if(q.type==0)q.panel=false}
// a script the chosen letters cannot draw moves to one that can
function guess(q,k){const t=q[k],f=k=='t1'?'f1':'f2',cur=q[f],has=r=>r.test(t);const set=(l,d)=>{if(!l.includes(cur)&&!cur.startsWith('own'))q[f]=d};if(has(/[\u0e00-\u0e7f]/))set(['kanit','chonburi','itim'],'kanit');else if(has(/[\uac00-\ud7af]/))set(['bhs','jua'],'bhs');else if(has(/[\u3040-\u30ff]/))set(['dela','yusei'],'dela');else if(has(/[\u3400-\u9fff]/))set(['tcs','tcr','dela','yusei'],'tcs');if(q[f]!=cur){const n=$('#'+f);n&&[...n.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.f==q[f]))}}
async function ownFont(f,k){const n='own'+own.length;try{const a=new FontFace('gf-'+n,await f.arrayBuffer());await a.load();document.fonts.add(a);own.unshift([n,f.name.replace(/\.\w+$/,'').slice(0,18)]);o()[k]=n;art();panel()}catch(e){say(T.badFile)}}
const img=async f=>{let u=URL.createObjectURL(f);if(/svg/.test(f.type)||/\.svg$/i.test(f.name)){let t=await f.text();const d=new DOMParser().parseFromString(t,'image/svg+xml').documentElement;let w=parseFloat(d.getAttribute('width')),h=parseFloat(d.getAttribute('height')),v=(d.getAttribute('viewBox')||'').split(/[\s,]+/).map(Number);if(v.length==4&&v[2]){w=v[2];h=v[3]}w=w||600;h=h||400;const k=1400/Math.max(w,h);d.setAttribute('width',w*k);d.setAttribute('height',h*k);if(v.length!=4)d.setAttribute('viewBox',`0 0 ${w} ${h}`);u=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(d)],{type:'image/svg+xml'}))}const i=new Image;i.src=u;await i.decode();const k=Math.min(1,1600/Math.max(i.width,i.height));return canvasOf(i,Math.max(1,i.width*k|0),Math.max(1,i.height*k|0))};
// logo: drop a flat white background, trim the margins
async function logo(f){try{const c=await img(f),x=c.getContext('2d'),w=c.width,h=c.height,d=x.getImageData(0,0,w,h),p=d.data;let op=0;for(let i=3;i<p.length;i+=4)if(p[i]>250)op++;const cor=[0,w-1,(h-1)*w,h*w-1].map(i=>[p[i*4],p[i*4+1],p[i*4+2]]);if(op>w*h*.985&&cor.every(q=>q.every((v,k)=>Math.abs(v-cor[0][k])<14))){const B=cor[0];for(let i=0;i<p.length;i+=4){const e=Math.max(Math.abs(p[i]-B[0]),Math.abs(p[i+1]-B[1]),Math.abs(p[i+2]-B[2])),a=clamp((e-10)/60,0,1);if(a<1&&a>0)for(let k=0;k<3;k++)p[i+k]=clamp(B[k]+(p[i+k]-B[k])/a,0,255);p[i+3]=a*255}}
 let X0=w,Y0=h,X1=0,Y1=0;for(let y=0;y<h;y++)for(let i=0;i<w;i++)if(p[(y*w+i)*4+3]>24){X0=Math.min(X0,i);X1=Math.max(X1,i);Y0=Math.min(Y0,y);Y1=Math.max(Y1,y)}if(X1<=X0)throw 0;x.putImageData(d,0,0);const r=document.createElement('canvas');r.width=X1-X0+1;r.height=Y1-Y0+1;r.getContext('2d').drawImage(c,-X0,-Y0);const q=o();q.src=r;q.lpos=q.lpos||(q.t1?'left':'only');mono(q);art();S.more=true;panel()}catch(e){say(T.badFile)}}
function mono(q){if(!q.src)return;if(!q.mono){q.logo=q.src;return}const c=canvasOf(q.src,q.src.width,q.src.height),x=c.getContext('2d');x.globalCompositeOperation='source-in';x.fillStyle=q.c1;x.fillRect(0,0,c.width,c.height);q.logo=c}
// the lens tells how strong the perspective is (35 mm equivalent focal length, if the camera wrote it)
async function lens(f){try{const v=new DataView(await f.slice(0,131072).arrayBuffer());if(v.getUint16(0)!=0xffd8)return 0;let i=2;while(i<v.byteLength-10){const m=v.getUint16(i),n=v.getUint16(i+2);if(m==0xffe1&&v.getUint32(i+4)==0x45786966){const b=i+10,le=v.getUint16(b)==0x4949,u=o=>v.getUint16(b+o,le),U=o=>v.getUint32(b+o,le),find=(d,t)=>{for(let k=0,n=u(d);k<n;k++){const e=d+2+k*12;if(u(e)==t)return e+8}return 0},x=find(U(4),0x8769);if(!x)return 0;const q=find(U(x),0xa405);const r=q?u(q):0;return r>=10&&r<=300?r:0}if(m<0xff00)break;i+=2+n}}catch(e){}return 0}
async function file(f){try{const f35=await lens(f);const b=await createImageBitmap(f,{imageOrientation:'from-image'}).catch(()=>img(f));S.sample=null;S.hour=0;night();S.opts=S.opts.slice(0,1);S.n=0;const q=o();q.ox=q.oy=0;q.h1=300;q.panel=false;q.cover=0;q.t1=q.t1||T.yourShop;S.f35=f35;await setPhoto(b);panel();window.TT&&TT('glow-first','own-photo')}catch(e){say(T.badFile);busy=0;busyOff()}}
const say=t=>{const d=$('#to');d.textContent=t;d.classList.add('on');clearTimeout(d.t);d.t=setTimeout(()=>d.classList.remove('on'),4200)};
async function sample(i,first){const s=SAMPLES[i];S.sample=i;const im=new Image;im.src=BASE+'ui/p'+i+'.jpg';await im.decode();S.opts=s.opts[T.set?.[i]??0].map(a=>({...D0,c2:a.c1||D0.c1,...a}));S.n=0;S.pre=s;S.f35=0;await setPhoto(im,s);if(!first)S.first=true;panel()}
/* ---------- output ---------- */
const two=async(q,h,w,{dim,hum=true,off,none}={})=>{let LL=null,DD;if(!none){await fonts(q);DD=GF.draw(q,pl,w>1900?4096:2048);E.setArt(DD.cv);LL=GF.params(q,pl,DD,lv)}E.render(LL,h,{w,off:!!off,sky:S.sky});const c=canvasOf(cv,cv.width,cv.height),x=c.getContext('2d'),k=c.width/photo.width;if(hum&&S.person&&!none){x.fillStyle=h>.4?'rgba(8,11,14,.9)':'rgba(40,46,46,.82)';x.beginPath();human(...S.person).forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](a*k,b*k));x.fill()}
 if(dim){const m=p=>P(...p).map(v=>v*k),lw=Math.max(1.5,c.width/900),z=c.width/62,lab=(t,[X,Y,d],s)=>{x.save();x.translate(X,Y);let r=d;if(r>1.6)r-=Math.PI;if(r<-1.6)r+=Math.PI;x.rotate(r);x.font=`600 ${z}px ${GF.UI}`;const tw=x.measureText(t).width;x.fillStyle='#d8ff3e';x.fillRect(-tw/2-z*.4,-z*.72,tw+z*.8,z*1.44);x.fillStyle='#10160f';x.textAlign='center';x.textBaseline='middle';x.fillText(t,0,z*.05);x.restore()},off=c.width*.022;const f=facts(q,DD);lab(ap(fmt(f.board[0])),GF.arrow(x,m([0,0]),m([pl.w,0]),'#d8ff3e',lw,-off));lab(ap(fmt(f.board[1])),GF.arrow(x,m([0,0]),m([0,pl.h]),'#d8ff3e',lw,off))}
 return c};
const back=()=>{art();draw()};
const stamp=()=>new Date().toLocaleDateString(document.documentElement.lang,{year:'numeric',month:'long',day:'numeric'});
const fname=(s,e)=>{const n=(S.job.client||o().t1||'sign').replace(/[^\p{L}\p{M}\p{N} _-]/gu,'').trim().replace(/\s+/g,'-')||'sign';return`${n}-${s}.${e}`};
const jpg=(c,q=.93)=>new Promise(r=>c.toBlob(r,'image/jpeg',q));
async function pic(h){busyOn();await tick();const c=await two(o(),h,paid?photo.width:Math.min(1280,photo.width));if(!paid){const x=c.getContext('2d'),z=c.width/58;x.font=`600 ${z}px ${GF.UI}`;const t=T.mark1;x.fillStyle='rgba(12,17,15,.72)';const w=x.measureText(t).width;x.fillRect(c.width-w-z*2,c.height-z*2.4,w+z*2,z*2.4);x.fillStyle='#fff';x.fillText(t,c.width-w-z,c.height-z*.85)}GF.save(await jpg(c),fname(h<.2?'day':h<.7?'dusk':'night','jpg'));back();busyOff();window.TT&&TT('glow-first','picture')}
const PG=()=>{const c=document.createElement('canvas');c.width=3300;c.height=2333;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,3300,2333);return[c,x]};
const pg=c=>({w:842,h:595,jpg:c.toDataURL('image/jpeg',.9),iw:c.width,ih:c.height});
const head=(x,t,sub)=>{let X=120;const j=S.job;if(j.logo){const h=110,w=Math.min(520,h*j.logo.width/j.logo.height);x.drawImage(j.logo,120,84,w,w*j.logo.height/j.logo.width);X+=w+44}if(j.shop)GF.textAt(x,j.shop,X,152,{z:56,b:600});GF.textAt(x,t,3180,148,{z:68,b:700,h:1,a:'right'});GF.textAt(x,[j.client,j.site,stamp()].filter(Boolean).join('   '),3180,212,{z:38,c:'#55605d',a:'right'})};
const foot=x=>{GF.textAt(x,(S.measured?T.basis1:T.basis2)+(/[\u3040-\u30ff\u4e00-\u9fff]/.test(T.day)?'。':'. ')+T.disclaimer,120,2240,{z:32,c:'#55605d',w:3060,max:2})};
const spec=q=>{const f=facts(q,GF.draw(q,pl,512));return[[T.make,T.types[q.type]],[T.board,`${ap(fmt(f.board[0]))} × ${fmt(f.board[1])}`],[T.lettering,`${ap(fmt(f.text[0]))} × ${fmt(f.text[1])}`],[T.letterH,ap(fmt(f.letter))],q.type!=3?[T.led,({warm:'2700K',soft:'3000K',white:'4000K',cool:'6500K'})[q.led]]:null].filter(Boolean)};
const specs=(x,q,Y)=>{let X=120;const L=spec(q),w=3060/Math.max(5,L.length);for(const[a,v]of L){GF.textAt(x,a,X,Y,{z:36,c:'#55605d'});GF.textAt(x,v,X,Y+62,{z:48,b:600,w:w-30,max:2,lh:1.15});X+=w}};
async function proposal(){busyOn();await tick();try{const pages=[];for(const[i,q]of S.opts.entries()){const[c,x]=PG();head(x,S.opts.length>1?`${T.option} ${'ABC'[i]}`:T.propT);const n=await two(q,.62,2400,{dim:true}),d=await two(q,0,1400,{off:true}),b=await two(q,0,1400,{none:true});GF.cover(x,n,120,270,2100,1181);GF.cover(x,d,2266,270,914,522);GF.cover(x,b,2266,872,914,522);GF.textAt(x,T.dusk,120,1512,{z:38,b:600});GF.textAt(x,`${T.day}${/[\u3040-\u30ff\u4e00-\u9fff]/.test(T.day)?'、':', '}${T.unlit}`,2266,842,{z:36,b:600});GF.textAt(x,T.today,2266,1444,{z:36,b:600});specs(x,q,1650);let y=1880;if(S.job.price){GF.textAt(x,T.j_price,120,y,{z:36,c:'#55605d'});GF.textAt(x,S.job.price,120,y+66,{z:56,b:600,w:900,max:2})}if(S.job.note)GF.textAt(x,S.job.note,S.job.price?1120:120,y+10,{z:40,w:S.job.price?2060:3060,max:4});foot(x);pages.push(pg(c))}
  if(S.opts.length>1){const[c,x]=PG();head(x,T.compare);const n=S.opts.length,w=(3060-60*(n-1))/n,h=Math.min(w*.5625,780);for(const[i,q]of S.opts.entries()){const X=120+i*(w+60);GF.textAt(x,`${T.option} ${'ABC'[i]}`,X,330,{z:46,b:700,h:1});GF.textAt(x,T.types[q.type],X,384,{z:34,c:'#55605d'});GF.cover(x,await two(q,.62,1500),X,430,w,h);GF.cover(x,await two(q,0,1500,{off:true}),X,460+h,w,h);let y=530+2*h;for(const[a,v]of spec(q).slice(1)){GF.textAt(x,a,X,y,{z:34,c:'#55605d'});GF.textAt(x,v,X+w,y,{z:38,b:600,a:'right'});y+=62;x.fillStyle='#c9d1ce';x.fillRect(X,y-44,w,2)}}if(S.job.price)GF.textAt(x,`${T.j_price}  ${S.job.price}`,120,2160,{z:46,b:600});foot(x);pages.push(pg(c))}
  GF.save(GF.pdf(pages),fname('proposal','pdf'));window.TT&&TT('glow-first','proposal')}finally{back();busyOff()}}
const flat=(x,q,X,Y,w,h)=>{const d=GF.draw(q,pl,3000),g=d.g,f=facts(q,d),c='#17201e',m=document.createElement('canvas');m.width=d.cv.width;m.height=d.cv.height;const y=m.getContext('2d');y.drawImage(d.cv,0,0);y.globalCompositeOperation='source-in';y.fillStyle='#1c2624';y.fillRect(0,0,m.width,m.height);
 const lb=(t,[a,b],r)=>{x.save();x.translate(a,b);x.rotate(r||0);x.font=`600 44px ${GF.UI}`;const tw=x.measureText(t).width;x.fillStyle='#fff';x.fillRect(-tw/2-14,-32,tw+28,64);x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';x.fillText(t,0,2);x.restore()};
 const part=(bx,by,bw,bh,Y0,H0,board)=>{const k=Math.min(w/bw,H0/bh),W=bw*k,H=bh*k,x0=X+(w-W)/2,y0=Y0+(H0-H)/2;if(board){x.fillStyle='#f0f3f1';x.fillRect(x0,y0,W,H);x.strokeStyle='#8a9491';x.lineWidth=3;x.strokeRect(x0,y0,W,H)}const s=k/d.s;x.drawImage(m,x0-(d.mg+bx)*k,y0-(d.mg+by)*k,m.width*s,m.height*s);return[x0,y0,W,H,k]};
 const h1=h*.40,[x0,y0,W,H]=part(0,0,pl.w,pl.h,Y+80,h1-80,1);lb(ap(fmt(f.board[0])),GF.arrow(x,[x0,y0],[x0+W,y0],c,3,-64));lb(ap(fmt(f.board[1])),GF.arrow(x,[x0,y0],[x0,y0+H],c,3,70),-Math.PI/2);{const K=W/pl.w,a=x0+g.X*K,b=a+g.gw*K;if(g.X*K>120)lb(ap(fmt(g.X)),GF.arrow(x,[x0,y0+H],[a,y0+H],c,3,64));if(x0+W-b>120)lb(ap(fmt(pl.w-g.X-g.gw)),GF.arrow(x,[b,y0+H],[x0+W,y0+H],c,3,64))}
 const[u,v,U,V,k]=part(g.X,g.Y,g.gw,g.gh,Y+h1+210,h-h1-210);lb(ap(fmt(f.text[0])),GF.arrow(x,[u,v],[u+U,v],c,3,-64));const L=g.A;if(L){const t=v+(g.bA-L.asc-g.Y)*k,b=v+(g.bA+L.des-g.Y)*k;lb(ap(fmt(f.letter)),GF.arrow(x,[u,t],[u,b],c,3,70),-Math.PI/2)}};
async function signoff(){busyOn();await tick();try{const q=o(),[c,x]=PG();head(x,T.signoffT);const box=(X,t,s)=>{x.strokeStyle='#17201e';x.lineWidth=5;x.strokeRect(X,1390,60,60);GF.textAt(x,t,X+92,1442,{z:58,b:700,h:1});GF.textAt(x,s,X+92,1508,{z:38,w:1330,c:'#39433f',max:4})};flat(x,q,330,270,1130,1040);GF.cover(x,await two(q,.72,2000),1690,280,1490,1030);box(120,T.boxSize,T.boxSizeP);box(1690,T.boxLight,(q.type==2?advice().replace(/<[^>]+>/g,'')+' ':'')+T.boxLightP);
  specs(x,q,1780);for(const[X,t,w]of[[120,T.nameL,900],[1120,T.signL,1160],[2380,T.dateL,800]]){x.fillStyle='#17201e';x.fillRect(X,2110,w,4);GF.textAt(x,t,X,2162,{z:36,c:'#55605d'})}foot(x);GF.save(GF.pdf([pg(c)]),fname('sign-off','pdf'));window.TT&&TT('glow-first','signoff')}finally{back();busyOff()}}
/* one letter at true size */
function glyph(ch,q){const h=q.h1*D.g.k,sc=Math.min(3,2600/h),L2=GF.line(ch,q.f1,h),c=document.createElement('canvas'),m=20;c.width=Math.ceil((L2.w+L2.l+2*m+h*.4)*sc);c.height=Math.ceil((L2.up+L2.dn+2*m)*sc);const x=c.getContext('2d',{willReadFrequently:true});x.setTransform(sc,0,0,sc,0,0);x.fillStyle='#000';GF.put(x,L2,m+Math.max(0,L2.l),m+L2.up);const P0=GF.trace(c,1/sc,.4);let a=1e9,b=1e9,A=0,B=0;for(const p of P0)for(const[u,v]of p){a=Math.min(a,u);A=Math.max(A,u);b=Math.min(b,v);B=Math.max(B,v)}return{paths:P0.map(p=>p.map(([u,v])=>[u-a,v-b])),w:A-a,h:B-b}}
function paperDlg(){const q=o(),cs=[...new Set(GF.seg(q.t1).filter(c=>c.trim()))];if(!cs.length)return say(T.noText);const d=$('#dlg');let pap=S.unit=='in'?'letter':'a4',ch=cs[0];const show=()=>{const g=glyph(ch,q),r=GF.paper(g.paths,g.w,g.h,'',pap);d.innerHTML=`<h2>${T.paper}</h2><p>${T.paperD}</p>${S.measured?'':`<p class="ad2">${T.notMeasured}</p>`}<div class="lt">${cs.map(c=>`<button data-l="${esc(c)}" aria-pressed="${c==ch}" style="font-family:'gf-${q.f1}',sans-serif">${esc(c)}</button>`).join('')}</div>${sel('pap',pap,[['a4','A4'],['letter','Letter']])}<p><b>${fmt(g.w)} × ${fmt(g.h)}</b>, ${T.sheets.replace('{n}',r.pages.length)}</p><div class="tw"><button class="bg" id="pgo">${T.savePdf}</button><button id="px">${T.close}</button></div>`;d.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{ch=b.dataset.l;show()});$('#pap').onclick=e=>{const b=e.target.closest('[data-v]');if(b){pap=b.dataset.v;show()}};$('#px').onclick=()=>d.close();$('#pgo').onclick=()=>{GF.save(GF.pdf(GF.paper(g.paths,g.w,g.h,`${Math.round(g.w)} x ${Math.round(g.h)} mm`,pap).pages),fname('paper-letter','pdf'));window.TT&&TT('glow-first','paper')}};show();d.showModal()}
async function outline(){busyOn();await tick();const q=o(),d=GF.draw({...q,type:q.type==3?3:1},pl,4096),x0=d.mg,P0=GF.trace(d.cv,1/d.s,.3).map(p=>p.map(([a,b])=>[a-x0,b-x0]));GF.save(new Blob([GF.svg(P0,pl.w,pl.h)],{type:'image/svg+xml'}),fname('outline','svg'));busyOff();if(!S.measured)say(T.notMeasured)}
const u8=c=>c?c.toDataURL('image/png'):null;
function saveJob(){const j={v:1,photo:photo.toDataURL('image/jpeg',.92),brush:u8(S.brush),skyC:u8(S.skyC),S:{quad:S.quad,hMM:S.hMM,wins:S.wins,auto:S.auto,sky:S.sky,ref:S.ref,refMM:S.refMM,measured:S.measured,person:S.person,f35:S.f35,unit:S.unit,n:S.n,hour:S.hour},opts:S.opts.map(q=>({...q,logo:null,src:u8(q.src)})),job:{...S.job,logo:u8(S.job.logo)}};GF.save(new Blob([JSON.stringify(j)],{type:'application/json'}),fname('job','glow'))}
const load=async u=>{if(!/^data:image\/(png|jpeg);/.test(u||''))return null;const i=new Image;i.src=u;await i.decode();return canvasOf(i,i.width,i.height)};
async function openJob(f){try{const j=JSON.parse(await f.text()),N=v=>Number.isFinite(+v)?+v:0,q4=a=>a.slice(0,4).map(p=>[N(p[0]),N(p[1])]);const ph=await load(j.photo);if(!ph)throw 0;const hex=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#ffffff',op=[];for(const a of j.opts.slice(0,3)){const q={...D0};for(const k in D0){const v=a[k];if(typeof D0[k]=='number')q[k]=N(v);else if(typeof D0[k]=='boolean')q[k]=!!v;else if(k!='logo'&&typeof v=='string')q[k]=/^[cps][12c]$/.test(k)&&D0[k][0]=='#'?hex(v):v.slice(0,60)}q.type=clamp(q.type|0,0,3);for(const f of['f1','f2'])if(!FONTS.some(x=>x[0]==q[f]))q[f]='spartan';q.pos2=['below','above','right'].includes(q.pos2)?q.pos2:'below';q.lpos=['left','right','top','only'].includes(q.lpos)?q.lpos:'';q.led=GF.LED[q.led]?q.led:'soft';q.src=await load(a.src);if(q.src)mono(q);op.push(q)}S.opts=op;S.n=0;S.sample=null;S.f35=0;await setPhoto(ph);const s=j.S;S.f35=clamp(N(s.f35),0,300);S.quad=q4(s.quad);S.hMM=clamp(N(s.hMM),20,2e4);S.wins=(s.wins||[]).slice(0,40).map(w=>({lit:!!w.lit,q:q4(w.q)}));S.auto=!!s.auto;S.sky=!!s.sky;S.ref=s.ref?s.ref.slice(0,2).map(p=>[N(p[0]),N(p[1])]):null;S.refMM=N(s.refMM);S.measured=!!s.measured;S.person=s.person?[N(s.person[0]),N(s.person[1])]:null;S.unit=s.unit=='in'?'in':'cm';S.n=clamp(N(s.n)|0,0,op.length-1);S.hour=clamp(N(s.hour),0,1);for(const k of['brush','skyC']){const c=await load(j[k]);if(c)S[k].getContext('2d').drawImage(c,0,0,photo.width,photo.height)}S.job={};for(const k of['shop','client','site','price','note'])if(typeof j.job?.[k]=='string')S.job[k]=j.job[k].slice(0,300);S.job.logo=await load(j.job?.logo);plane();zones();front();night();S.step='sign';panel()}catch(e){say(T.badFile);busy=0;busyOff()}}
/* ---------- full version ---------- */
const PR=SHOP.price||'US$29';function gate(f){if(paid||!SHOP.url)return f();const d=$('#dlg');d.innerHTML=`<h2>${T.fullH}</h2><p>${T.fullP.replace('{p}',PR)}</p><img src="${BASE}ui/pages.webp" alt=""><p class="tw"><a class="bg" href="${SHOP.url}" target="_blank" rel="noopener">${T.buy} ${PR}</a><button id="px">${T.close}</button></p><form id="kf"><label class="tf"><span>${T.key}</span><input name="k" autocomplete="off"></label><button>${T.unlock}</button><output></output></form>`;d.showModal();$('#px').onclick=()=>d.close();$('#kf').onsubmit=async e=>{e.preventDefault();const k=e.target.k.value.trim(),ou=e.target.querySelector('output');if(!k)return;ou.textContent='…';try{const j=await(await fetch('https://api.gumroad.com/v2/licenses/verify',{method:'POST',body:new URLSearchParams({product_id:SHOP.id,license_key:k,increment_uses_count:'false'})})).json(),q=j.purchase||{};if(j.success&&!q.refunded&&!q.chargebacked&&!q.disputed){paid=true;try{localStorage['gf.key']=k}catch(e){}document.body.classList.add('paid');d.close();panel();say(T.thanks);window.TT&&TT('glow-first','key-ok')}else ou.textContent=T.keyBad}catch(e){ou.textContent=T.keyNet}}}
if(paid)document.body.classList.add('paid');
stage.addEventListener('dragover',e=>{e.preventDefault()});stage.addEventListener('drop',e=>{e.preventDefault();const f=e.dataTransfer.files[0];if(!f)return;if(/^image/.test(f.type))file(f);else if(/\.glow$/.test(f.name))openJob(f)});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();$('#er').hidden=false});
window.GFS={S,E,o,two,glide,go,sample,facts,pl:()=>pl,D:()=>D,art,draw,front,zones,file,logo,proposal,signoff,paperDlg,glyph,openJob,panel,night,unlock(){paid=true;panel()}};
(async()=>{night();S.opts=[{...D0}];S.first=true;S.step='sign';await sample(T.first||0,true);panel();document.body.classList.add('rd');if(!matchMedia('(prefers-reduced-motion:reduce)').matches){S.hour=.12;S.on=false;night();draw();await new Promise(r=>setTimeout(r,500));glide(.66,1900);setTimeout(()=>{S.on=true;night();draw()},1500)}})();
})();
