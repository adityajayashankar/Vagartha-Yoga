/**
 * The cloth is drawn in two passes.
 * RELIEF programs add folds (height and slope) into a small half-float texture,
 * one program per shape: as a single program they took seconds to compile on Windows.
 * SHADE lights that relief at full resolution, then lays in weave and zari.
 * Coordinates: `p` is centred, with the shorter viewport side spanning -1 to 1.
 */
export const VERTEX = `#version 300 es
in vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;

const relief = (height: string) => `#version 300 es
precision highp float;
in vec2 v;out vec4 o;
uniform vec2 uRes;uniform float uTime,uBreath,uSwell,uWeight;uniform vec3 uPointer;

float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){
  // p-i, not fract(p): the two can disagree at exactly 0, which leaves a seam.
  vec2 i=floor(p),f=p-i;f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
float ridge(float s){float w=1.-abs(fract(s)-.5)*2.;return pow(smoothstep(0.,1.,w),1.7);}
${height}
void main(){
  vec2 c=uRes/min(uRes.x,uRes.y),p=(v*2.-1.)*c;float e=.006;
  float r=height(p+vec2(e,0.),c),l=height(p-vec2(e,0.),c),u=height(p+vec2(0.,e),c),d=height(p-vec2(0.,e),c);
  o=vec4((r+l+u+d)*.25,(r-l)/(2.*e),(u-d)/(2.*e),1.)*uWeight;
}`;

/** Laid loosely over a floor. */
export const LOOSE = relief(`float height(vec2 p,vec2 c){float t=uTime;
  vec2 q=p+.34*vec2(noise(p*.9+vec2(t*.05,1.7)),noise(p*.8+vec2(4.2,-t*.04)))-.17;
  float s=dot(q,normalize(vec2(.86,.52)));
  float a=smoothstep(.18,.85,noise(p*.62+vec2(7.+t*.02,2.)));
  float h=.62*a*ridge(s*1.05+.18*noise(p*1.3)+t*.012);
  h+=.26*ridge(s*2.3+.5*noise(p*1.1+3.)+.2-t*.008)*(1.-.5*a);
  return h+.08*noise(p*3.1+vec2(s*2.,0.));
}`);

/** Regular yoga: drawn straight between two corners. */
export const TAUT = relief(`float height(vec2 p,vec2 c){float t=uTime;
  vec2 d1=p-vec2(-c.x*1.25,c.y*1.35),d2=p-vec2(c.x*1.3,-c.y*1.7);
  float h=.74*ridge(atan(d1.y,d1.x)*4.4+.10*noise(p*1.2+t*.03))*exp(-length(d1)*.36);
  h+=.60*ridge(atan(d2.y,d2.x)*4.+.4+.10*noise(p*1.2-t*.03))*exp(-length(d2)*.40);
  return h+.10*ridge(dot(p,normalize(vec2(.6,.8)))*1.5+.2*noise(p*.8));
}`);

/** Prenatal: resting over a round form. */
export const ROUND = relief(`float height(vec2 p,vec2 c){float t=uTime;
  float wide=smoothstep(.98,1.25,c.x);
  vec2 q=p-mix(vec2(0.,-c.y*.30),vec2(c.x*.42,.06),wide);
  float r=length(q)+1e-4,x=r/(mix(.52,.56,wide)*(1.+.05*uBreath));
  vec2 u=q/r;float a=atan(q.y,q.x)/6.28318;
  float cap=1.20*exp(-pow(x,2.7)*.62);
  float skirt=smoothstep(1.10,2.7,x);
  float wob=.55*noise(u*1.7+r*.35+vec2(3.,7.))+.12*noise(p*1.6+t*.02);
  float g=.60*ridge(a*9.+wob)*skirt+.12*ridge(a*22.+1.4*wob)*skirt;
  return cap+g+.05*ridge(dot(p,vec2(.5,.8))*1.3)*(1.-skirt);
}`);

/** Postnatal: hung from two points, like a sari cradle. */
export const CRADLE = relief(`float height(vec2 p,vec2 c){float t=uTime;
  vec2 q=p-vec2(.045*sin(t*.5)*(1.-p.y),0.);
  float w=max(c.x*1.22,1.2),x=clamp(q.x/w,-1.,1.);
  float sag=max(1.22*c.y-q.y,0.),arc=1.-x*x*.80;
  float u=sag/(.10+arc)/max(1.,c.y*.72);
  float edge=smoothstep(0.,.3,1.-abs(x)*.92);
  float h=.60*ridge(u*1.45+.10*noise(p*1.3+t*.02)+.12)*edge+.15*ridge(u*3.5+.35*noise(p*1.1))*edge;
  vec2 b=vec2(q.x/(w*.46),(q.y+.20*c.y)/.46);
  return mix(h,h*.30+.80,exp(-dot(b,b))*.80);
}`);

/** What presses on the cloth: a guided breath from below, a finger from above. */
export const TOUCH = relief(`float height(vec2 p,vec2 c){
  float h=uSwell*exp(-dot(p,p)*1.15);
  if(uPointer.z>.001){vec2 d=p-uPointer.xy;float r2=dot(d,d);
    h-=uPointer.z*(.40*exp(-r2*7.)-.12*exp(-r2*2.2)*ridge(atan(d.y,d.x)*1.59155));}
  return h;
}`);

export const SHADE = `#version 300 es
precision highp float;
in vec2 v;out vec4 o;
uniform sampler2D uHeight,uWeave,uBorder,uWordA,uWordB;
uniform vec2 uRes;      // CSS pixels
uniform float uBand;    // border height (its repeat is square), CSS pixels
uniform vec2 uHems;     // where each visible border starts, CSS pixels from the bottom
uniform vec4 uRectA,uRectB; // woven word boxes: left, bottom, width, height
uniform vec2 uReveal;   // how much of each word has been woven

float woven(sampler2D tex,vec4 r,float reveal,vec2 px){
  if(reveal<=0.||r.z<=0.)return 0.;
  vec2 u=(px-r.xy)/r.zw;
  if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return 0.;
  // Each weft row crosses at its own pace, so the word arrives as thread.
  float row=fract(sin(floor(px.y/3.)*12.9898)*43758.5453);
  float edge=u.x+row*.22;
  return texture(tex,vec2(u.x,1.-u.y)).r*(1.-smoothstep(reveal*1.26-.03,reveal*1.26,edge));
}
void main(){
  float m=min(uRes.x,uRes.y);vec2 asp=uRes/m;
  vec4 s=texture(uHeight,v);vec2 g=s.yz;g/=1.+.16*length(g);
  vec3 n=normalize(vec3(-g*.60,1.));
  vec2 L2=normalize(vec2(-.60,.80));vec3 L=normalize(vec3(L2*.80,.72));

  float sh=0.;
  for(int i=1;i<=9;i++){float f=float(i),d=f*.022*(1.+f*.12);
    float hh=texture(uHeight,v+L2*d/(2.*asp)).x;sh=max(sh,(hh-s.x-d*.70)*2.2/(1.+f*.20));}
  sh=smoothstep(0.,.95,sh);
  float ao=0.;
  for(int i=0;i<8;i++){float a=float(i)*.785+.3;vec2 d=vec2(cos(a),sin(a));
    ao+=max(0.,texture(uHeight,v+d*.05/(2.*asp)).x-s.x)+.6*max(0.,texture(uHeight,v+d*.14/(2.*asp)).x-s.x);}
  ao=clamp(ao*.17,0.,1.);

  vec2 px=v*uRes;
  vec4 w=texture(uWeave,(px+g*2.)/512.);
  vec2 wn=w.xy-.5;
  vec3 nf=normalize(n+vec3(wn*.30,0.));
  float dif=clamp(dot(nf,L),0.,1.),wrap=clamp((dot(n,L)+.4)/1.4,0.,1.);
  float li=clamp((mix(dif,wrap,.5)-.22)/.80,0.,1.);
  li*=(1.-.44*sh)*(1.-.40*ao);

  vec3 deep=vec3(.800,.735,.665),mid=vec3(.968,.940,.892),high=vec3(1.,.996,.980);
  vec3 col=li<.58?mix(deep,mid,smoothstep(-.12,.58,li)):mix(mid,high,smoothstep(.58,1.,li));
  col+=vec3(.045,.020,0.)*sh*(1.-ao);
  col*=.965+.07*w.z;

  // Zari sits in the weave, so it slides with the slope of each fold.
  vec2 tp=px+g*m*.0055;
  vec4 b=vec4(0.);float under=0.;
  // The border sways less than the selvedge runs past its edge, so a white sheet always meets dye.
  float sway=px.y+8.5*tanh(g.y*m*.0055/8.5);
  for(int i=0;i<2;i++){float t=sway-(i==0?uHems.x:uHems.y);
    if(t>-9.&&t<uBand)b=max(b,texture(uBorder,vec2(tp.x/uBand,1.-max(t,0.)/uBand)));
    else if(t>-40.&&t<=-9.)under=max(under,smoothstep(-40.,-9.,t));}
  col*=1.-.20*under*under;
  // Words bend less than the border in steep folds, so they stay readable.
  vec2 wp=px+g*m*.0055/(1.+.5*length(g));
  float zari=max(b.r,max(woven(uWordA,uRectA,uReveal.x,wp),woven(uWordB,uRectB,uReveal.y,wp)));

  vec3 hv=normalize(L+vec3(0.,0.,1.));
  vec3 nz=normalize(n+vec3(wn.x*.8,wn.y*.35,0.));
  float env=.5+.5*sin((nz.x*2.3+nz.y*2.9)*1.9+.9);
  float sp=pow(max(dot(nz,hv),0.),26.);
  float gv=clamp(env*.62+li*.42-.25*sh-.10*ao,0.,1.);
  vec3 g0=vec3(.47,.315,.105),g1=vec3(.795,.60,.265),g2=vec3(.985,.875,.60);
  vec3 gold=gv<.55?mix(g0,g1,smoothstep(.05,.55,gv)):mix(g1,g2,smoothstep(.55,1.,gv)*.75);
  gold=gold*(.86+.24*w.w)+vec3(.16,.13,.07)*sp+vec3(.14,.11,.05)*pow(w.w,5.)*(1.-sh);
  col=mix(col,min(gold,vec3(1.)),zari);
  col=mix(col,mix(vec3(.36,.02,.17),vec3(.76,.085,.39),li),b.g*(1.-b.r));
  o=vec4(clamp(col,0.,1.),1.);
}`;
