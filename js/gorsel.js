/* Malzemeler: sıva, cam, zemin, çatı, yaprak gibi yüzeylerin ayrıntısı burada, resim dosyası olmadan hesaplanır.
   Binanın ölçüsü ve rengi değişmez; yalnız yüzeyin görünüşü ayrıntılanır. Her malzemenin userData.tur sayısı hangi yüzey olduğunu söyler:
   1 okul sıvası, 2 tuğla rengi taban, 3 okul camı, 4 çevre (duvar, kaldırım, ev), 5 bahçe asfaltı, 6 yol, 7 metal çatı, 8 toprak ve çim,
   9 iç duvar ve eşya, 10 iç zemin, 11 iç tavan, 12 yaprak, 13 ev camı, 14 kiremit, 15 renkli cam, 0 düz yüzey.
   Kalite: 0 düşük, 1 orta, 2 yüksek. */
const GK = { k:1, mal:new Set() };
const gU = { gT:{ value:0 }, gGun:{ value:1 }, gIsik:{ value:0 }, gRuz:{ value:.3 }, gYag:{ value:0 }, gMev:{ value:0 }, gKutuA:{ value:new THREE.Vector3() }, gKutuB:{ value:new THREE.Vector3() }, gProb:{ value:new THREE.Vector4() } };
const G_ORTAK = `
uniform float gT,gGun,gIsik,gRuz,gYag,gMev;uniform vec3 gKutuA,gKutuB;uniform vec4 gProb;float gYuk=0.;float gPur=-1.;vec3 gEk=vec3(0.);
float gH(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float gN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gH(i),gH(i+vec2(1,0)),f.x),mix(gH(i+vec2(0,1)),gH(i+vec2(1,1)),f.x),f.y);}
#if KAL>0
float gF(vec2 p){return .55*gN(p)+.3*gN(p*2.07+17.3)+.15*gN(p*4.3+5.1);}
#else
float gF(vec2 p){return .64*gN(p)+.36*gN(p*2.07+17.3);}
#endif
float gCiz(float d,float w,float px){return (1.-smoothstep(w,w+px*1.3,d))*min(1.,w*2./max(px,1e-5)+.12);}
`;
/* pencerenin arkasındaki oda: ışın odanın duvarlarına, tavanına ve zeminine çarptırılır */
const G_ODA = `
vec3 gOda(vec3 P,vec3 n,out float yan){
  vec3 D=normalize(P-cameraPosition);bool ez=abs(n.z)>abs(n.x);float u=ez?P.x:P.z,du=ez?D.x:D.z,dd=max(.02,abs(ez?D.z:D.x)),dv=D.y;
  float W=7.13,H=3.4,B=6.2;float c=floor((u+20.)/W),k=floor((P.y-1.8)/H);float x=u+20.-c*W,y=P.y-1.8-k*H;float r=gH(vec2(c*1.7+(ez?0.:31.),k*3.1+sign(ez?n.z:n.x)*7.));
  float tx=du>0.?(W-x)/du:-x/min(du,-1e-4),ty=dv>0.?(3.05-y)/dv:-y/min(dv,-1e-4),tz=B/dd,t=min(min(tx,ty),tz);vec3 q=vec3(x+du*t,y+dv*t,dd*t);vec3 R;
  if(t==ty){if(dv>0.){R=vec3(.82);vec2 l=abs(fract(vec2(q.x/W*2.,q.z/B*2.))-.5);if(l.x<.13&&l.y<.17)R=vec3(1.);yan=l.x<.13&&l.y<.17?1.:0.;}
    else{vec2 s=vec2(q.x/1.6,q.z/1.25);R=vec3(.40,.41,.40);vec2 f=fract(s);if(f.x>.14&&f.x<.86&&f.y>.3&&f.y<.74&&q.z<5.)R=vec3(.52,.36,.18);}}
  else if(t==tz){R=q.y<1.35?vec3(.36,.41,.46):vec3(.83,.84,.82);float o=abs(q.x-W*.5);if(q.y>.95&&q.y<2.2&&o<1.75)R=o<.1||r<.35&&q.x<W*.5?vec3(.05,.06,.07):vec3(.88,.9,.89);if(q.x<1.15&&q.x>.2&&q.y<2.1)R=vec3(.42,.22,.10);if(q.x>W-1.7&&q.x<W-.4&&q.y>1.2&&q.y<2.)R=mix(vec3(.38,.1,.13),vec3(.86,.8,.6),step(.5,gH(floor(q.xy*4.))));}
  else R=q.y<1.35?vec3(.34,.39,.44):vec3(.76,.77,.76);
  float koy=mix(1.,.3,clamp(q.z/B,0.,1.));float acik=step(.45,gH(vec2(c*5.3+.7+(ez?0.:9.),k*2.9+1.3+sign(ez?n.z:n.x))));
  /* perde: her sınıfta başka açıklıkta */
  float pr=gH(vec2(c+3.1,k+8.7)),pe=pr<.5?0.:pr*1.25;vec3 pc=pr<.75?vec3(.72,.68,.58):vec3(.30,.36,.50);float kv=.82+.18*sin(u*34.+sin(u*7.)*2.);
  float px=x+du/dd*.12,py=y+dv/dd*.12;float pd=step(px,pe)+step(W-pe,px);
  vec3 g=R*(koy*(.23*gGun+.012)+acik*gIsik*(.55+.3*yan))+acik*gIsik*yan*.8;if(pd>.5&&py>.3)g=pc*kv*(.30*gGun+.015+acik*gIsik*.42);yan=acik;return g*mix(vec3(1.),vec3(1.,.86,.66),min(1.,gIsik)*acik);
}`;
const G_RENK = `
  vec3 gn=normalize(vKN),gP=vKP;float gUz=length(vViewPosition);vec2 gu=abs(gn.y)>.6?gP.xz:abs(gn.x)>.6?gP.zy:gP.xy;float gpx=length(fwidth(gu)),gyk=1.-smoothstep(16.,48.,gUz);
#if TUR==1||TUR==2
  {vec3 c=diffuseColor.rgb;float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),duv=smoothstep(.16,.24,mx);
   if(abs(gn.y)<.6){float n=gF(gu*.33),n2=gN(gu*vec2(7.,6.)),m=gN(gu*55.)*.6+gN(gu*21.)*.4;
    c*=mix(1.,(.935+.1*n)*(1.+(n2-.5)*.035)*(1.+(m-.5)*.06*gyk),duv);gYuk=(m*.0016+n2*.0012)*duv*gyk;
   #if TUR==1
    /* levha birleşimleri, denizliklerin altındaki hafif yağmur izi, saçak altı ve dip kiri */
    float jx=abs(fract(gu.x/2.35+.27)-.5)*2.35,jy=abs(mod(gP.y-4.98,3.4)-1.7);jx=2.35*.5-jx;jy=1.7-jy;float j=max(gCiz(jx,.007,gpx),gCiz(jy,.007,gpx));c*=1.-.3*j*duv*step(.02,mn);gYuk-=j*.004*gyk;
    float a=mod(5.6-gP.y,3.4),iz=(1.-smoothstep(.1,1.15,a))*smoothstep(0.,.025,a)*smoothstep(.42,.9,gN(vec2(gu.x*4.6,floor(gP.y*.3)*3.+2.)*1.1))*(.45+.55*gN(vec2(gu.x*31.,gP.y*.7)));iz+=(1.-smoothstep(0.,.9,19.-gP.y))*step(gP.y,19.)*.5*gN(vec2(gu.x*8.,1.));
    c*=mix(vec3(1.),vec3(.80,.795,.765),clamp(iz,0.,1.)*.85*duv);
    if(mx-mn>.06)c=mix(c,mix(c,vec3(dot(c,vec3(.33))),.12)*1.08,n);
   #endif
    c*=1.-(1.-smoothstep(0.,.55+.3*n2,gP.y))*.2*duv;
   }else{float n=gF(gu*1.7);c*=.92+.13*n;gYuk=gN(gu*40.)*.001*gyk;}
   diffuseColor.rgb=c;}
#elif TUR==3||TUR==13
  {float yan;vec3 o;
   #if TUR==3&&KAL>0
    o=gOda(gP,gn,yan);
   #else
    vec2 k=floor(gu*vec2(.35,.36));float r=gH(k);yan=step(.55,r);o=mix(vec3(.05,.055,.06),vec3(.45,.42,.36),step(.72,gH(k+4.))*.6)*(.55*gGun+.03)+yan*gIsik*vec3(.95,.68,.38)*.5;
   #endif
   vec3 ton=vColor/max(.02,max(vColor.r,max(vColor.g,vColor.b)));gEk=o*mix(vec3(1.),ton,.55);diffuseColor.rgb*=.12;gPur=.045;}
#elif TUR==15
  {float n=gN(gu*3.);diffuseColor.rgb*=.93+.1*n;gEk=diffuseColor.rgb*(.05*gGun+.22*gIsik*step(.5,gH(floor(gu*.14))));gPur=.12;}
#elif TUR==4
  {vec3 c=diffuseColor.rgb;float mx=max(c.r,max(c.g,c.b)),d=smoothstep(.12,.2,mx);
   if(abs(gn.y)<.6){float n=gF(gu*.3+floor(gP.xz*.02).x),m=gN(gu*30.);c*=mix(1.,(.90+.17*n)*(1.+(m-.5)*.07*gyk),d);c*=1.-(1.-smoothstep(0.,.7,gP.y))*.2*d;gYuk=m*.0015*gyk*d;}
   else if(gP.y<.1&&gP.y>.03&&mx>.3){ /* kaldırım parkesi */ vec2 b=gu/vec2(.4,.2);b.x+=.5*mod(floor(b.y),2.);vec2 f=abs(fract(b)-.5);float e=max(gCiz((.5-f.x)*.4,.006,gpx),gCiz((.5-f.y)*.2,.006,gpx))*(1.-smoothstep(18.,40.,gUz));c*=(.86+.2*gH(floor(b)))*(.9+.18*gF(gu*.6))*(1.-.42*e);gYuk=-e*.004*gyk+gN(gu*50.)*.001*gyk;}
   else c*=.93+.12*gF(gu*1.3);diffuseColor.rgb=c;}
#elif TUR==5||TUR==6
  {vec3 c=diffuseColor.rgb;float g1=gN(gu*85.),g2=gN(gu*31.),n=gF(gu*.22),n2=gF(gu*1.1);c*=(.84+.27*n)*(.94+.12*n2)*(1.+((g1-.5)*.36+(g2-.5)*.18)*gyk);gYuk=(g1*.003+g2*.002)*gyk;
   /* ince çatlaklar ve ek yerleri */
   vec2 w=gu+vec2(gN(gu*.9),gN(gu*.9+31.))*1.5;float ct=abs(gN(w*.42)-.5),cm=smoothstep(.52,.7,gN(gu*.13+9.));float ca=gCiz(ct,.0028,gpx*.42)*cm*(1.-smoothstep(14.,42.,gUz));c*=1.-.5*ca;gYuk-=ca*.006*gyk;
   #if TUR==5
    vec2 ek=abs(fract((gu+vec2(1.3,.7))/6.)-.5)*6.;float e=max(gCiz(3.-ek.x,.012,gpx),gCiz(3.-ek.y,.012,gpx));c*=1.-.3*e;gYuk-=e*.004*gyk;
   #else
    float yama=step(.86,gH(floor(gu*vec2(.12,.3))));c*=1.-.14*yama;
   #endif
   /* rögar kapağı */
   #if TUR==5
    vec2 rk=gP.x<10.?vec2(-9.4,17.9):vec2(33.4,14.6);
   #else
    vec2 rh=floor(gP.xz/vec2(31.,1000.));vec2 rk=vec2((rh.x+.5)*31.,30.4);
   #endif
   float rd=length(gP.xz-rk);if(rd<.42){float hz=step(rd,.33);vec2 b=abs(fract((gP.xz-rk)*9.)-.5);float ka=step(.26,b.x)*step(.26,b.y);c=mix(vec3(.17),mix(vec3(.10,.105,.11),vec3(.2,.205,.21),ka),hz);if(rd>.33&&rd<.35)c=vec3(.03);gYuk=ka*.004*hz;gPur=.5;}
   diffuseColor.rgb=c;}
#elif TUR==7
  {float s=floor((gP.x+20.3)/.705),n=gF(vec2(gP.x*.4,gP.z*.25+gP.y*.3));diffuseColor.rgb*=(.955+.05*gH(vec2(s,1.)))*(.94+.09*n);float iz=smoothstep(.5,.95,gN(vec2(gP.x*3.1,2.)))*gN(vec2(gP.x*14.,gP.y*.8));diffuseColor.rgb*=mix(vec3(1.),vec3(.86,.855,.83),iz*.5);gPur=.36+.14*n;gYuk=gN(vec2(gP.x*2.,gP.y*3.))*.0022;}
#elif TUR==8
  {float n=gF(gu*.045),n2=gF(gu*.5),n3=gN(gu*7.);vec3 cim=mix(vec3(.115,.185,.06),vec3(.21,.26,.09),n2),top=mix(vec3(.34,.29,.21),vec3(.44,.40,.31),n2);if(gMev>.5)cim=mix(vec3(.30,.24,.09),vec3(.36,.30,.13),n2);float o=smoothstep(.40,.56,n+.12*(n2-.5));diffuseColor.rgb=mix(top,cim,o)*(.8+.4*n3*gyk+.2*(1.-gyk));gYuk=n3*.01*gyk;}
#elif TUR==9
  {vec3 c=diffuseColor.rgb;float mx=max(c.r,max(c.g,c.b));if(abs(gn.y)<.6){float n=gF(gu*.7),m=gN(gu*70.)*.5+gN(gu*28.)*.5;c*=(.965+.06*n)*(1.+(m-.5)*.03*gyk);gYuk=m*.0007*gyk*smoothstep(.1,.2,mx);}else c*=.97+.05*gF(gu*2.);diffuseColor.rgb=c;}
#elif TUR==10
  {vec2 k=floor(gu/.45),f=abs(fract(gu/.45)-.5);float d=min(.5-f.x,.5-f.y)*.45,e=gCiz(d,.0022,gpx);diffuseColor.rgb*=(.95+.09*gH(k))*(.95+.1*gF(gu*.5));gPur=mix(.2+.12*gF(gu*3.)+.05*gH(k+3.),.75,e);gYuk=(-e*.0016+gH(k+7.)*dot(fract(gu/.45)-.5,vec2(gH(k)-.5,gH(k+1.)-.5))*.0011);}
#elif TUR==11
  {diffuseColor.rgb*=.96+.06*gF(gu*.6);}
#elif TUR==12
  {float n=gF(gP.xz*1.4+gP.y);diffuseColor.rgb*=.72+.55*n;gPur=.72;}
#elif TUR==14
  {float s=gP.y*7.5,f=fract(s);vec2 b=vec2((abs(dFdx(gP.x))+abs(dFdy(gP.x))>abs(dFdx(gP.z))+abs(dFdy(gP.z))?gP.x:gP.z)*3.6,floor(s));float a=1.-smoothstep(28.,85.,gUz);diffuseColor.rgb*=mix(1.,(.7+.42*f)*(.88+.24*gH(floor(b)))*(.84+.2*abs(sin(b.x*3.1416))),a)*(.88+.22*gF(gP.xz*.3));gYuk=f*.02*(1.-smoothstep(12.,40.,gUz));}
#endif
#if defined(ICERI)
  /* köşelerde birikmiş hafif gölge: döşemeye, tavana ve süpürgeliğe yakın yerler */
  {float y=mod(gP.y-1.8+.0005,3.41);if(abs(gn.y)<.6&&gP.y<15.2){float g=(1.-smoothstep(0.,.42,y))*.24+smoothstep(2.62,3.05,y)*.13;diffuseColor.rgb*=1.-g;}}
#endif`;
const G_SU = `
#if TUR==5||TUR==6||TUR==4
  if(gn.y>.7&&gP.y<.12){float cu=smoothstep(.50,.62,gF(gP.xz*.17+3.7)+.1*gN(gP.xz*.9))*smoothstep(.25,.95,uIslak);
   #if TUR==4
    cu*=.35;
   #endif
   if(cu>.01){diffuseColor.rgb*=mix(1.,.38,cu);roughnessFactor=mix(roughnessFactor,.03,cu);gYuk*=1.-cu;
    #if KAL>0
    if(gYag>.02&&gUz<34.){vec2 p=gP.xz*2.6;for(int i=0;i<2;i++){vec2 c=floor(p),f=fract(p)-.5;float h=gH(c+float(i)*17.),t=fract(gT*(.9+.4*h)+h),r=length(f-(vec2(gH(c+2.),gH(c+5.))-.5)*.4);gYuk+=sin((r-t*.45)*46.)*exp(-abs(r-t*.45)*22.)*(1.-t)*.0045*cu*gYag;p=p*1.37+9.3;}}
    #endif
   }}
  /* karda ayak izleri: birkaç ayrı yürüyüş çizgisi */
  #if TUR==5&&KAL>0
  if(uKar>.35&&gn.y>.7&&gUz<48.){float iz=0.;for(int i=0;i<4;i++){float fi=float(i);vec2 p=i<2?gP.xz:gP.zx;float c=i==0?16.2:i==1?18.6:i==2?33.5:39.;float s=p.y-c-sin(p.x*.23+fi*2.)*.9-sin(p.x*.071+fi)*1.3;float a=floor(p.x/.36),yan=mod(a,2.)*2.-1.;vec2 q=vec2((fract(p.x/.36)-.5)*.36,s-yan*.11);iz=max(iz,1.-smoothstep(.75,1.15,length(q/vec2(.145,.055))));}
   iz*=smoothstep(.35,.8,uKar);diffuseColor.rgb*=mix(vec3(1.),vec3(.60,.66,.76),iz);gYuk-=iz*.012;}
  #endif
#endif
  if(gPur>=0.)roughnessFactor=mix(gPur,roughnessFactor,karOrt);`;
const G_KABART = `
#if KAL>0&&TUR>0&&TUR!=12
  {vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);float hx=dFdx(gYuk),hy=dFdy(gYuk);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float d=dot(sx,r1);vec3 g=sign(d)*(hx*r1+hy*r2);vec3 y=normalize(abs(d)*normal-g*(1.-karOrt*.6));if(d!=0.)normal=y;}
#endif`;
/* yansıma, içeride odanın duvarlarına göre düzeltilir; yoksa zemindeki lamba yansıması kayar */
const G_YANSI = THREE.ShaderChunk.envmap_physical_pars_fragment.replace('vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );', `
  if(gProb.w>.5){vec3 a=(gKutuB-vKP)/reflectVec,b=(gKutuA-vKP)/reflectVec,m=max(a,b);float t=min(min(m.x,m.y),m.z);if(t>0.)reflectVec=normalize(vKP+reflectVec*t-gProb.xyz);}
  vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );`);
function gorselYama(m, tur, iceri) {
  if (!m.isMeshStandardMaterial) return; if (tur != null) m.userData.tur = tur; if (iceri) m.userData.iceri = true; if (m.userData.hava) return; m.userData.hava = true; GK.mal.add(m); m.addEventListener('dispose', () => GK.mal.delete(m));
  const tanim = () => { m.defines = { ...m.defines, TUR:m.userData.tur || 0, KAL:GK.k }; if (m.userData.iceri) m.defines.ICERI = ''; }; m.userData.tanim = tanim; tanim();
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, havaU, gU);
    s.vertexShader = 'varying vec3 vKN;varying vec3 vKP;uniform float gT,gRuz;\n' + s.vertexShader
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        vec3 kn = objectNormal;
        #ifdef USE_INSTANCING
          mat3 kIm = mat3(instanceMatrix); kn /= vec3(dot(kIm[0],kIm[0]), dot(kIm[1],kIm[1]), dot(kIm[2],kIm[2])); kn = kIm * kn;
        #endif
        vKN = normalize(mat3(modelMatrix) * kn);`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        #if TUR==12
        { vec3 yp = vec3(0.);
          #ifdef USE_INSTANCING
            yp = instanceMatrix[3].xyz;
          #endif
          float yh = smoothstep(.0, 2.5, yp.y + position.y * .5), f = yp.x * .35 + yp.z * .27; transformed.xyz += (vec3(sin(gT * 1.3 + f), sin(gT * 2.1 + f * 1.7) * .4, cos(gT * 1.1 + f * 1.3)) * .5 + vec3(sin(gT * 6.3 + f * 9.), cos(gT * 7.1 + f * 7.), sin(gT * 5.7 + f * 11.)) * .22) * gRuz * yh * .5; }
        #endif
        vec4 kp = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          kp = instanceMatrix * kp;
        #endif
        vKP = (modelMatrix * kp).xyz;`);
    s.fragmentShader = 'uniform float uKar,uIslak,uPar;float karOrt = 0.;varying vec3 vKN;varying vec3 vKP;\n' + G_ORTAK + s.fragmentShader
      .replace('#include <envmap_physical_pars_fragment>', G_YANSI + '\n#if TUR==3&&KAL>0\n' + G_ODA + '\n#endif\n')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n#if TUR==3||TUR==13\n totalEmissiveRadiance = gEk;\n#else\n totalEmissiveRadiance += gEk;\n#endif\n totalEmissiveRadiance += karOrt * uPar * vec3(.10, .115, .14);')
      .replace('#include <color_fragment>', `#include <color_fragment>
        ${G_RENK}
        float yk = smoothstep(.35, .75, normalize(vKN).y), yol = step(-.05, vKP.y) * step(vKP.y, -.005);
        #ifdef ICERI
          yk = 0.;
        #endif
        float leke = .5 + .25 * sin(vKP.x * .83 + sin(vKP.z * .57) * 1.7) + .25 * sin(vKP.z * 1.13 + vKP.x * .31);
        float ort = yk * smoothstep(leke * .55, leke * .55 + .45, uKar) * (1. - yol * (.12 + .3 * leke));
        float isil = fract(sin(dot(floor(vKP.xz * 26.), vec2(12.9898, 78.233))) * 43758.5453); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.95, .97, 1.) * (.93 + .09 * gN(vKP.xz * 1.7)) + step(.992, isil) * .5, ort); karOrt = ort;
        diffuseColor.rgb *= 1. - .42 * uIslak * yk;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + G_SU + '\n roughnessFactor = mix(roughnessFactor, min(roughnessFactor, .28), uIslak * yk * smoothstep(.35, .8, leke));')
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n#if TUR==3||TUR==13\n reflectedLight.indirectSpecular *= 2.6;\n#endif')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + G_KABART);
  };
  m.customProgramCacheKey = () => 'okul-gorsel'; m.needsUpdate = true;
}
const havaMal = m => gorselYama(m);
/* kaliteyi değiştirir: 0 düşük, 1 orta, 2 yüksek */
function malKalite(k) { if (GK.k === k) return; GK.k = k; for (const m of GK.mal) { m.userData.tanim(); m.needsUpdate = true; } }
/* kenarları yuvarlatılmış kutu (sıra, masa, dolap) */
function yuvKutu(w, h, d, r = .008) {
  r = Math.min(r, Math.min(w, h, d) * .32); if (r < .0015) return new THREE.BoxGeometry(w, h, d); const g = new THREE.BoxGeometry(1, 1, 1, 3, 3, 3).toNonIndexed(), p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3(), i_ = [w / 2 - r, h / 2 - r, d / 2 - r], a = [w, h, d];
  for (let i = 0; i < p.count; i++) { const q = [p.getX(i), p.getY(i), p.getZ(i)], ic = q.map((t, j) => Math.sign(t) * i_[j]); /* iç köşe ve dış yön: kenardaki noktalar yana açılır */ v.fromArray(q.map(t => Math.abs(t) > .49 ? Math.sign(t) : 0)); v.normalize(); n.setXYZ(i, v.x, v.y, v.z); p.setXYZ(i, ic[0] + v.x * r, ic[1] + v.y * r, ic[2] + v.z * r); }
  return g;
}
