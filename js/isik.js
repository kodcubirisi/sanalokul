/* Işık ve görüntü kalitesi: gökyüzünden gelen ışık, odaların yansıması, güneş gölgesi, köşe gölgesi (AO), ışık taşması (bloom),
   alan derinliği ve Düşük / Orta / Yüksek ayarı. Hiçbiri sahnenin biçimini değiştirmez. */
const KALITE = [
  { ad:'Düşük', pr:1, golge:1024, cevre:false, ao:false, bloom:false, yaprak:.45, toz:0 },
  { ad:'Orta', pr:1.5, golge:2048, cevre:true, ao:false, bloom:false, yaprak:.75, toz:140 },
  { ad:'Yüksek', pr:2, golge:4096, cevre:true, ao:true, bloom:true, yaprak:1, toz:260 }];

/* ---------- Gökyüzü ışığı: her saat ve hava için bir kez hesaplanır ---------- */
const cevreIsik = {
  pm:null, on:new Map(), oda:new Map(), dis:null, son:null,
  kur() { this.pm = new THREE.PMREMGenerator(cizer); const s = this.s = new THREE.Scene(); this.kure = new THREE.Mesh(new THREE.SphereGeometry(700, 32, 20), kubbe.material); const m = r => new THREE.MeshBasicMaterial({ color:r, toneMapped:false }); this.yer = new THREE.Mesh(new THREE.CircleGeometry(600, 40).rotateX(-Math.PI / 2).translate(0, -4, 0), m('#000')); this.ufuk = m('#000'); s.add(this.kure, this.yer); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.2832 + rast(i) * .1, q = new THREE.Mesh(new THREE.BoxGeometry(34, 14 + rast(i + 9) * 16, 6), this.ufuk); q.position.set(Math.cos(a) * 95, 3, Math.sin(a) * 95); q.lookAt(0, 3, 0); s.add(q); } },
  gokten() {
    const k = S.zaman + '|' + S.hava; let t = this.on.get(k); if (t) return t.texture; if (!this.pm) this.kur(); const u = kubbe.material.uniforms, z = S.zaman === 'gece' ? .06 : S.zaman === 'aksam' ? .5 : 1, d = u.disk.value; u.disk.value = 0; this.yer.material.color.set('#77756b').multiplyScalar(.3 * z); this.ufuk.color.set(S.zaman === 'aksam' ? '#8c6a5a' : '#a08d80').multiplyScalar(.4 * z);
    t = this.pm.fromScene(this.s, .02, .5, 1500); u.disk.value = d; if (this.on.size > 14) { const [e, v] = this.on.entries().next().value; v.dispose(); this.on.delete(e); } this.on.set(k, t); return t.texture;
  },
  /* içerideki yansıma küpleri: [x0, x1, z0, z1, katın yüksekliği, tavan] */
  ODA:[[4.65, 12.6, -1.6, 8.05, 0], [12.7, 19.6, 1.6, 8.05, 0], [-1.7, 6.74, -8.05, -1.65, 0], [6.6, 12.6, 1.65, 8.05, 1], [6, 12.6, 1.65, 8.05, 2], [-21.6, -14.95, 1.65, 8.05, 3], [-27.4, -21.15, -8.05, -1.65, 3], [-20, -14.65, 1.65, 8.05, 1], [-27.55, -20, 1.65, 8.05, 1]],
  yer_(x, y, z) { const h = y - ICY; for (const [i, o] of this.ODA.entries()) if (x > o[0] - .05 && x < o[1] + .05 && z > o[2] - .05 && z < o[3] + .05 && h > o[4] * KOT - .2 && h < o[4] * KOT + 3.3) return ['o' + i, o[0], o[1], o[2], o[3], o[4] * KOT, TAV];
    if (h > ENUST - .3) return salonIci(x, z) ? ['salon', SALON.CX - SALON.x1, SALON.CX - SALON.x0, SALON.CZ - SALON.z1, SALON.CZ + SALON.z1, ENUST, SALON.tavan - ENUST] : ['ust', -15, 19.6, -8, 8, ENUST, 6]; const k = Math.max(-1, Math.min(3, Math.floor((h + .35) / KOT))); return k < 0 ? ['alt', -5.5, 12.6, -8, 1.6, -KOT, TAV] : ['k' + k, Math.max(-22.4, x - 11), Math.min(19.6, x + 11), -1.6, 1.6, k * KOT, TAV, Math.round(x / 8)]; },
  icten() {
    const p = kamera.position, y = this.yer_(p.x, p.y, p.z), k = y[0] + '|' + (y[7] ?? '') + '|' + S.zaman; let t = this.oda.get(k);
    if (!t) { if (!this.pm) this.kur(); if (this.yakala) return this.son; this.yakala = true; const h = this.kup ??= new THREE.WebGLCubeRenderTarget(128, { type:THREE.HalfFloatType, generateMipmaps:false }), c = this.kk ??= new THREE.CubeCamera(.08, 60, h), m = [y[1], y[2], y[3], y[4]], q = new THREE.Vector3(Math.min(m[1] - .6, Math.max(m[0] + .6, y[0][0] === 'k' ? p.x : (m[0] + m[1]) / 2)), ICY + y[5] + Math.min(1.7, y[6] * .5), (m[2] + m[3]) / 2), rt = cizer.getRenderTarget(), ig = insanG.visible, w = gU.gProb.value.w; gU.gProb.value.w = 0; insanG.visible = false; const kis = (y[0][0] === 'o' ? .4 : 1) * (S.zaman === 'gece' ? .45 : 1), g0 = gok.intensity, l0 = icLamba.map(l => l.intensity); gok.intensity *= kis; icLamba.forEach(l => { l.intensity *= kis; }); const env0 = sahne.environment; sahne.environment = null; c.position.copy(q); c.updateMatrixWorld(true); cizer.setRenderTarget(h, 0); const tamam = hazirlik.once('kup'); if (tamam) { c.update(cizer, sahne); hazirlik.sonra(); } insanG.visible = ig; sahne.environment = env0; gok.intensity = g0; icLamba.forEach((l, i) => { l.intensity = l0[i]; }); gU.gProb.value.w = w; cizer.setRenderTarget(rt); if (!tamam) { this.yakala = false; return this.son; } t = { h:this.pm.fromCubemap(h.texture), q }; if (this.oda.size > 16) { const [e, v] = this.oda.entries().next().value; v.h.dispose(); this.oda.delete(e); } this.oda.set(k, t); this.yakala = false; }
    gU.gProb.value.set(t.q.x, t.q.y, t.q.z, 1); gU.gKutuA.value.set(y[1], ICY + y[5], y[3]); gU.gKutuB.value.set(y[2], ICY + y[5] + y[6], y[4]); return t.h.texture;
  },
  sec(ice) { if (!KALITE[GK.k].cevre) { sahne.environment = null; return; } if (ice) { sahne.environment ??= this.gokten(); sahne.environment = this.son = this.icten() || sahne.environment; } else { gU.gProb.value.w = 0; sahne.environment = this.gokten(); } } };

/* ---------- Güneş gölgesi: dışarıda bütün bahçe, içeride bulunulan yerin çevresi ---------- */
const golgeAlan = { im:null, k:'',
  koy(im) {
    const c = gunes.shadow.camera, p = kamera.position, k = im ? `${Math.round(p.x / 6)},${Math.round(p.z / 6)},${Math.round((p.y - ICY) / KOT)}` : 'dis'; if (k === this.k && gunes.userData.yon === S.zaman) return; this.k = k; const yon = gunes.userData.yonV ||= new THREE.Vector3(); yon.copy(gunes.position).sub(gunes.target.position).normalize(); gunes.userData.yon = S.zaman;
    if (im) { const m = new THREE.Vector3(Math.round(p.x / 6) * 6, p.y, Math.round(p.z / 6) * 6); gunes.target.position.copy(m); Object.assign(c, { left:-17, right:17, top:15, bottom:-15, near:60, far:190 }); gunes.shadow.normalBias = .015; gunes.shadow.bias = -.0003; }
    else { gunes.target.position.set(0, 0, 0); Object.assign(c, { left:-75, right:75, top:60, bottom:-60, near:10, far:300 }); gunes.shadow.normalBias = .06; gunes.shadow.bias = -.0004; }
    gunes.position.copy(gunes.target.position).addScaledVector(yon, 140); gunes.target.updateMatrixWorld(); c.updateProjectionMatrix(); cizer.shadowMap.needsUpdate = true;
  } };
sahne.add(gunes.target);

/* ---------- Saat ve hava değişince ışık yumuşakça geçer ---------- */
const gecisI = { a:null, b:null, u:1, acik:false,
  al() { const k = kubbe.material.uniforms; return { r:[k.ust.value, k.alt.value, sahne.fog.color, gok.color, gok.groundColor, gunes.color].map(c => c.clone()), s:[k.fiz.value, k.bulut.value, sahne.fog.near, sahne.fog.far, gok.userData.g || gok.intensity, gunes.intensity, cizer.toneMappingExposure, gU.gGun.value, gU.gIsik.value, MAL.isik.emissiveIntensity, k.gunR.value] }; },
  yaz(o) { const k = kubbe.material.uniforms; [k.ust.value, k.alt.value, sahne.fog.color, gok.color, gok.groundColor, gunes.color].forEach((c, i) => c.copy(o.r[i])); const s = o.s; k.fiz.value = s[0]; k.bulut.value = s[1]; sahne.fog.near = s[2]; sahne.fog.far = s[3]; gok.userData.g = s[4]; gunes.intensity = s[5]; cizer.toneMappingExposure = s[6]; gU.gGun.value = s[7]; gU.gIsik.value = s[8]; k.gunR.value = s[10]; },
  tik(dt) { if (this.u >= 1) return; this.u = Math.min(1, this.u + dt / 1.8); const e = this.u * this.u * (3 - 2 * this.u); this.yaz({ r:this.a.r.map((c, i) => c.clone().lerp(this.b.r[i], e)), s:this.a.s.map((v, i) => v + (this.b.s[i] - v) * e) }); } };
{ const esk = sonZaman; sonZaman = (ad, acik) => {
    const once = gecisI.acik ? gecisI.al() : null; gecisI.u = 1; esk(ad, acik); const u = kubbe.material.uniforms, h = S.hava, gun = ad === 'gunduz', gece = ad === 'gece', kapali = YAGMURLU(h) || h === 'kar' || h === 'sis';
    u.fiz.value = kapali ? 0 : gun ? .72 : ad === 'aksam' ? .55 : 0; u.bulut.value = kapali ? .95 : h === 'sonbahar' ? .5 : h === 'karli' ? .3 : .36; u.gun.value.copy(gunes.position).sub(gunes.target.position).normalize(); u.gunR.value = kapali ? 0 : gece ? .35 : 1; u.gece.value = gece ? 1 : 0;
    gU.gGun.value = gun ? 1 : gece ? .03 : .42; const e = acik === null ? { gunduz:0, aksam:.62, gece:.95 }[ad] : acik ? 1 : 0; gU.gIsik.value = e; gU.gMev.value = h === 'sonbahar' ? 1 : 0; golgeAlan.k = '';
    if (once && !oynatim && !mesgul && !sakin && !kayit) { gecisI.a = once; gecisI.b = gecisI.al(); gecisI.u = 0; cevreIsik.sec(S.mod === 'ic'); gecisI.yaz(once); } }; }

/* ---------- Son işlem: resmin üstüne eklenir, resmin kendisi değişmez ---------- */
const sonIs = {
  kur() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); this.kam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.dort = new THREE.Mesh(g); this.dort.frustumCulled = false; this.s = new THREE.Scene(); this.s.add(this.dort); this.derM = new THREE.MeshBasicMaterial({ colorWrite:false, side:THREE.DoubleSide }); const V = 'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', M = (f, un, o = {}) => new THREE.ShaderMaterial({ vertexShader:V, fragmentShader:'varying vec2 u;' + f, uniforms:Object.fromEntries(Object.entries(un).map(([k, v]) => [k, { value:v }])), depthTest:false, depthWrite:false, toneMapped:false, ...o });
    const DER = 'uniform sampler2D dz;uniform vec2 nf;float dr(vec2 p){float z=texture2D(dz,p).x;return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}';
    this.ao = M(DER + `uniform vec2 px,tn;uniform float yc;vec3 yr(vec2 p){float d=dr(p);return vec3((p*2.-1.)*tn*d,-d);}
      void main(){vec3 P=yr(u);if(-P.z>90.){gl_FragColor=vec4(1.);return;}vec3 a=yr(u+vec2(px.x,0.))-P,b=P-yr(u-vec2(px.x,0.)),c=yr(u+vec2(0.,px.y))-P,d=P-yr(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
      float rnd=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),R=yc*clamp(-P.z/9.,.6,3.2),o=0.;float sr=R/(-P.z*tn.y)*.5;sr=min(sr,.16);
      for(int i=0;i<12;i++){float k=(float(i)+.5)/12.,t=(float(i)+rnd)*2.39996;vec2 q=u+vec2(cos(t)*tn.y/tn.x,sin(t))*sr*sqrt(k);vec3 v=yr(q)-P;float l=length(v);o+=max(0.,dot(v,n)/(l+1e-4)-.07-.0016*-P.z)*smoothstep(1.,.35,l/R);}
      float s=1.-clamp(o/12.*1.9,0.,.72);gl_FragColor=vec4(mix(s,1.,smoothstep(45.,90.,-P.z)));}`, { dz:null, nf:new THREE.Vector2(), px:new THREE.Vector2(), tn:new THREE.Vector2(), yc:.55 });
    this.bul = M(DER + 'uniform sampler2D t;uniform vec2 px;void main(){float d=dr(u),a=0.,w=0.;for(int x=-2;x<2;x++)for(int y=-2;y<2;y++){vec2 q=u+(vec2(float(x),float(y))+.5)*px;float k=exp(-abs(dr(q)-d)*(5./(.3+d*.12)));a+=texture2D(t,q).x*k;w+=k;}gl_FragColor=vec4(a/w);}', { dz:null, nf:new THREE.Vector2(), t:null, px:new THREE.Vector2() });
    this.carp = M('uniform sampler2D t;void main(){float a=texture2D(t,u).x;gl_FragColor=vec4(mix(vec3(.10,.12,.17),vec3(1.),a),1.);}', { t:null }, { blending:THREE.MultiplyBlending, transparent:true });
    this.esik = M('uniform sampler2D t;uniform vec2 px;uniform float e;void main(){vec3 c=(texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb)*.25;float m=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(e,1.,m),1.);}', { t:null, px:new THREE.Vector2(), e:.9 });
    this.yay = M('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}', { t:null, d:new THREE.Vector2() });
    this.ekle = M('uniform sampler2D t;uniform float g;void main(){gl_FragColor=vec4(texture2D(t,u).rgb*g,1.);}', { t:null, g:.3 }, { blending:THREE.AdditiveBlending, transparent:true });
    this.alanD = M(DER + 'uniform sampler2D t;uniform vec2 px;uniform float od,gu;float cc(float d){return clamp((abs(d-od)/max(od,d)-.22)*1.5,0.,1.)*gu*(d<od?.7:1.);}void main(){float d=dr(u),k=cc(d);vec3 c=texture2D(t,u).rgb;float w=1.;for(int i=0;i<18;i++){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/18.);vec2 q=u+vec2(cos(a),sin(a))*r*px*k;float e=dr(q),b=e<d-.4?cc(e)/max(.01,gu):1.;c+=texture2D(t,q).rgb*b;w+=b;}gl_FragColor=vec4(c/w,1.);}', { dz:null, nf:new THREE.Vector2(), t:null, px:new THREE.Vector2(), od:20, gu:1 });
    const H = (z) => new THREE.WebGLRenderTarget(4, 4, { depthBuffer:z, minFilter:THREE.LinearFilter, magFilter:THREE.LinearFilter, generateMipmaps:false }); this.hd = H(true); this.hd.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType); this.h1 = H(false); this.h2 = H(false); this.b1 = H(false); this.b2 = H(false); this.B = new THREE.Vector2();
  },
  olc(w, h) { if (this.w === w && this.h === h) return; this.w = w; this.h = h; const a = Math.max(2, w >> 1), b = Math.max(2, h >> 1); for (const t of [this.hd, this.h1, this.h2]) t.setSize(a, b); for (const t of [this.b1, this.b2]) t.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2)); this.kop?.dispose(); this.kop = new THREE.FramebufferTexture(w, h); this.kop.minFilter = this.kop.magFilter = THREE.LinearFilter; },
  ciz(m, h) { this.dort.material = m; cizer.setRenderTarget(h || null); cizer.render(this.s, this.kam); },
  /* derinlik resmi: saydam ve ışıklı şeyler katılmaz */
  katman() { const ice = S.mod === 'ic', k = ice + '|' + sahne.children.length + '|' + icG.children.length; if (k === this.kk && performance.now() - this.kz < 4000) return; this.kk = k; this.kz = performance.now(); sahne.traverse(o => { if (!o.isMesh) return; const m = Array.isArray(o.material) ? o.material[0] : o.material; o.layers.disable(1); if (m && !m.transparent && m.depthWrite && m.colorWrite && !o.isPoints && o !== kubbe && !m.isShaderMaterial) o.layers.enable(1); }); },
  derinlik(kam) { this.katman(); const m = kam.layers.mask, om = sahne.overrideMaterial, bg = sahne.background, ot = cizer.shadowMap.autoUpdate, ng = cizer.shadowMap.needsUpdate, en_ = sahne.environment; kam.layers.set(1); sahne.overrideMaterial = this.derM; cizer.shadowMap.needsUpdate = false; cizer.setRenderTarget(this.hd); cizer.clear(true, true, false); cizer.render(sahne, kam); sahne.overrideMaterial = om; kam.layers.mask = m; cizer.shadowMap.needsUpdate = ng; cizer.setRenderTarget(null); },
  yap(kam) {
    const Q = KALITE[GK.k], film = Q.bloom && alanDer.acik && (!!oynatim || !!kayit || mesgul) && S.mod !== 'xray' && S.mod !== 'kat'; if (!Q.ao || S.mod === 'xray' || S.mod === 'kat') return; if (!this.s) this.kur(); cizer.getDrawingBufferSize(this.B); const W = this.B.x, H = this.B.y; this.olc(W, H); const ac = cizer.autoClear; cizer.autoClear = false; const tn = Math.tan(kam.fov * R / 2), nf = m => m.uniforms.nf.value.set(kam.near, kam.far), a = [2 / W, 2 / H];
    this.derinlik(kam); for (const m of [this.ao, this.bul, this.alanD]) { m.uniforms.dz.value = this.hd.depthTexture; nf(m); } this.ao.uniforms.px.value.set(...a); this.ao.uniforms.tn.value.set(tn * kam.aspect, tn); this.ao.uniforms.yc.value = S.mod === 'ic' ? .55 : .8; this.ciz(this.ao, this.h1); this.bul.uniforms.t.value = this.h1.texture; this.bul.uniforms.px.value.set(...a); this.ciz(this.bul, this.h2); this.carp.uniforms.t.value = this.h2.texture; this.ciz(this.carp);
    const kop = () => cizer.copyFramebufferToTexture(new THREE.Vector2(0, 0), this.kop); if (film) { kop(); const u = this.alanD.uniforms; u.t.value = this.kop; u.px.value.set(.0075 * H / W, .0075); u.od.value = alanDer.uzak(kam); u.gu.value = alanDer.guc(); if (u.gu.value > .02) this.ciz(this.alanD); }
    kop(); this.esik.uniforms.t.value = this.kop; this.esik.uniforms.px.value.set(1 / W, 1 / H); this.esik.uniforms.e.value = S.zaman === 'gece' ? .72 : S.mod === 'ic' ? .93 : .955; this.ciz(this.esik, this.b1); const d = [4 / W, 4 / H]; for (const s of [1.2, 2.6]) { this.yay.uniforms.t.value = this.b1.texture; this.yay.uniforms.d.value.set(d[0] * s, 0); this.ciz(this.yay, this.b2); this.yay.uniforms.t.value = this.b2.texture; this.yay.uniforms.d.value.set(0, d[1] * s); this.ciz(this.yay, this.b1); }
    this.ekle.uniforms.t.value = this.b1.texture; this.ekle.uniforms.g.value = S.zaman === 'gece' ? .5 : S.mod === 'ic' ? .2 : .14; this.ciz(this.ekle); cizer.autoClear = ac; cizer.setRenderTarget(null);
  } };
/* alan derinliği yalnız film ve kliplerde; ekranda gezerken her yer net kalır */
const alanDer = { acik:depo.al('alanDer', true), _v:new THREE.Vector3(), uzak(k) { if (S.mod === 'ic') return 3.4; const h = durum.h; return Math.max(3, k.position.distanceTo(this._v.set(h[0], h[1], h[2]))); }, guc() { return S.rop ? 0 : S.mod === 'ic' ? .3 : .55; } };

/* ---------- Kendiliğinden kalite ---------- */
const kalite = {
  sec:depo.al('kalite', 'oto'), n:0, t0:0, az:0, oran:1, isin:0,
  tahmin() { const son = depo.al('kaliteOto2', null); if (son) { this.oran = son[1]; return son[0]; } return kartGucu > 1 ? this.cihaz() || 1 : 0; },
  cihaz() { const c = navigator.hardwareConcurrency || 4, dok = matchMedia('(pointer:coarse)').matches; return dok ? (c >= 8 ? 1 : 0) : c >= 8 ? 2 : c >= 4 ? 1 : 0; },
  uygula(k) { malKalite(k); const kb = k ? 5 : 3; if (kubbe.material.defines.KB !== kb) { kubbe.material.defines.KB = kb; kubbe.material.needsUpdate = true; cevreIsik.on.clear(); } const Q = KALITE[k]; this.pr = Q.pr * this.oran; if (gunes.shadow.mapSize.x !== Q.golge) { gunes.shadow.mapSize.set(Q.golge, Q.golge); gunes.shadow.map?.dispose(); gunes.shadow.map = null; } cizer.shadowMap.needsUpdate = true; sahne.environment = null; if (typeof agacKalite === 'function') agacKalite(Q.yaprak); boyutla(); BOLUMLER.film?.boz?.(); },
  koy(s) { this.sec = s; depo.koy('kalite', s); this.n = this.isin = this.az = 0; this.oran = s === 'hiz' ? .7 : 1; this.uygula(s === 'oto' ? this.tahmin() : s === 'hiz' ? 0 : +s); this.yaz(); },
  yenile(y) { mesaj(y, 'Yenile', () => location.reload()); },
  /* kullanıcı Oto'ya basınca ölçüm baştan başlar */
  bastan() { try { localStorage.removeItem('okul3b-kaliteOto2'); } catch { /* yok */ } this.koy('oto'); },
  yaz() { document.querySelectorAll('#kalite button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === String(this.sec))); const e = $('#kaliteD'); if (e) e.textContent = this.sec === 'oto' ? `Cihaza göre seçilen: ${this.oran < .8 ? 'En hızlı' : KALITE[GK.k].ad}` : this.sec === 'hiz' ? 'Görüntü biraz yumuşar, uygulama en akıcı hâliyle çalışır.' : ''; },
  /* akıcılık düşerse kendiliğinden bir basamak iner */
  tik(t) {
    if (mesgul || oynatim || kayit || document.hidden) { this.n = 0; return; } if (!this.n++) { this.t0 = this.sonT = t; return; } if (t - this.sonT > 2500) { this.n = 0; return; } this.sonT = t; const s = t - this.t0; if (s < 1500 || this.n < 4) return; const f = (this.n - 1) / s * 1000; this.n = 0; this.fps = f; if (++this.isin < 3) return;      // açılıştaki hazırlık sayılmaz
    if (f >= 28 || this.indi) { this.az = 0; return; } if (++this.az < (f < 18 ? 1 : 2)) return; this.az = 0;
    if (this.sec !== 'oto') { if (this.sec !== 'hiz' && f < 20 && !this.soru) { this.soru = true; mesaj('Uygulama bu cihazda ağır çalışıyor.', 'Hızlandır', () => { depo.koy('kalite', 'oto'); depo.koy('kaliteOto2', [0, 1]); location.reload(); }); } return; }
    /* çalışırken yüzeyler yeniden hazırlanmaz (sayfayı dondurur): yalnız çözünürlük iner, kalanı bir sonraki açılışta uygulanır */
    this.isin = 1; if (this.oran > .62) { this.oran = this.oran > .9 ? .8 : .6; this.pr = KALITE[GK.k].pr * this.oran; boyutla(); } else this.indi = true; depo.koy('kaliteOto2', [0, GK.k ? 1 : this.oran]); this.yaz(); if (!HAFIF && !this.soru) { this.soru = true; this.yenile('Uygulama bu cihaz için hafifletildi. Tam hız için sayfayı yenile.'); } } };

/* ---------- İçeride güneşte uçuşan toz ---------- */
const tozP = new THREE.Points(new THREE.BufferGeometry(), new THREE.ShaderMaterial({ transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, uniforms:{ gT:gU.gT, m:{ value:new THREE.Vector3() }, g:{ value:1 }, o:yagU.olcek }, vertexShader:'uniform float gT,o;uniform vec3 m;attribute float f;varying float a;void main(){vec3 k=vec3(9.,3.,9.),p=position*k+vec3(sin(gT*.13+f*9.),-gT*.03*(.4+f)+sin(gT*.21+f*20.)*.3,cos(gT*.11+f*13.))*.6;p=mod(p-m,k)-k*.5+m;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(.006*o/-q.z,1.,5.);a=(.35+.65*sin(gT*.6+f*40.)*sin(gT*.6+f*40.))*smoothstep(.5,1.4,-q.z)*smoothstep(5.,2.5,-q.z);}', fragmentShader:'uniform float g;varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(vec3(1.,.95,.85)*a*g*(1.-d*2.),1.);}' }));
{ const n = 260, p = new Float32Array(n * 3), f = new Float32Array(n); for (let i = 0; i < n; i++) { p.set([rast(i), rast(i + 300), rast(i + 700)], i * 3); f[i] = rast(i + 1100); } tozP.geometry.setAttribute('position', new THREE.BufferAttribute(p, 3)); tozP.geometry.setAttribute('f', new THREE.BufferAttribute(f, 1)); tozP.frustumCulled = false; tozP.renderOrder = 6; sahne.add(tozP); }

/* ---------- Her çizimden önce ---------- */
let isikT = 0;
function isikKoy() {
  { const v = SOGUK(S.hava) || YAGMURLU(S.hava); for (const m of KISLIK) m.gor = v; }      // kışlıklar yalnız soğuk havada çizilir
  const im = S.mod === 'ic', t = performance.now(), dt = Math.min(.1, (t - isikT) / 1000); isikT = t; gecisI.tik(mesgul || oynatim || kayit ? 9 : dt); kalite.tik(t); const ct = sakin && !oynatim && !mesgul ? 24 : sayi.ct; gU.gT.value = ct % 3600; gU.gRuz.value = ruzgar.g || .2; gU.gYag.value = YAGMURLU(S.hava) ? yagU.guc.value : 0; kubbe.material.uniforms.t.value = ct;
  kat2Cam.color.setScalar(S.zaman === 'gece' ? .05 : (S.zaman === 'aksam' ? .55 : 1) * (YAGMURLU(S.hava) ? .6 : 1));
  golgeAlan.koy(im && icHazir && GK.k > 0); if (icHazir) katGoster(im || !!S.drone || !!S.gezgin); const q = KALITE[GK.k]; { if (gok.userData.son !== gok.intensity) gok.userData.taban = gok.intensity; const sl = im && kamera.position.y > ICY + ENUST - .3 && salonIci(kamera.position.x, kamera.position.z); const kucuk = im && cevreIsik.yer_(...kamera.position.toArray())[0][0] === 'o'; icLamba.forEach(l => { l.distance = sl ? 26 : 11; l.intensity = l.userData.g * (sl ? 5.5 : im && q.cevre ? (S.zaman === 'gece' ? .55 : 1) * (kucuk ? .7 : 1) : 1); }); gok.intensity = gok.userData.son = gok.userData.taban * (im ? (q.cevre ? (sl ? 1.5 : kucuk ? .5 : 1.15) : sl ? 2.6 : kucuk ? 1 : 1.35) : !q.cevre ? 1 : S.mod === 'normal' ? .16 : .8); } cevreIsik.sec(im); tozP.visible = im && q.toz > 0 && S.zaman !== 'gece'; tozP.geometry.setDrawRange(0, q.toz); tozP.material.uniforms.m.value.copy(kamera.position); tozP.material.uniforms.g.value = S.zaman === 'gunduz' ? .5 : .3;
}
/* yalnız bulunulan kat (ve merdivenden görünenler) çizilir */
function katGoster(v) { if (!icKat.l.length) return; const h = kamera.position.y - ICY, k = S.mod === 'ic' ? h / KOT : null, mer = k != null && kamera.position.z < -1.2; for (const o of icKat.l) { const [a, b, m] = o.userData.kat; o.visible = !(k != null) || (k > a - .25 && k < b + .1) || (m && k > a - 1.6 && k < b + 1.5) || (mer && k > a - .9 && k < b + .9); } }
const icKat = { l:[] };
/* içerideki parçaları kat kat ayırır; merdiven boşluklarına değenler üst ve alt kattan da görünür */
function icKatAyir() {
  const M = new THREE.Matrix4(), v = new THREE.Vector3(), kutuB = new THREE.Box3(), B2 = new THREE.Box3(), kat = b => { const a = Math.floor((b.min.y - ICY + .3) / KOT), c = Math.floor((b.max.y - ICY - .35) / KOT) + 1, mer = b => (b.max.x > 6.7 && b.min.x < 13.1 && b.min.z < -1.4) || (b.max.x > 17.4 && b.min.z < 3) || (b.min.x < -14.8 && b.max.x > -19.7 && b.min.z < -1.4); return [Math.min(4, a), Math.max(a + 1, Math.min(6, c)), mer(b)]; };
  icG.updateMatrixWorld(true); const ek = [];
  for (const o of [...icG.children]) {
    if (o.isInstancedMesh && o.count > 40) { const kova_ = new Map(); o.geometry.computeBoundingBox(); for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, M); M.premultiply(o.matrixWorld); kutuB.copy(o.geometry.boundingBox).applyMatrix4(M); const k = kat(kutuB); if (kutuB.max.y > ICY + ENUST - .3) { k[0] = Math.min(k[0], 4); k[1] = 6; } const s = k.join(); let q = kova_.get(s); if (!q) kova_.set(s, q = { k, l:[] }); q.l.push(i); }
      if (kova_.size > 1) { const c = new THREE.Color(); for (const { k, l } of kova_.values()) { const m = new THREE.InstancedMesh(o.geometry, o.material, l.length); m.name = o.name; m.renderOrder = o.renderOrder; m.castShadow = o.castShadow; m.receiveShadow = o.receiveShadow; m.matrixAutoUpdate = o.matrixAutoUpdate; m.position.copy(o.position); m.quaternion.copy(o.quaternion); m.scale.copy(o.scale); l.forEach((i, j) => { o.getMatrixAt(i, M); m.setMatrixAt(j, M); if (o.instanceColor) { o.getColorAt(i, c); m.setColorAt(j, c); } }); m.computeBoundingSphere(); m.userData = { ...o.userData, kat:k }; ek.push(m); } icG.remove(o); o.dispose(); continue; } }
    if (o.isLight) continue; kutuB.setFromObject(o); if (kutuB.isEmpty()) continue; const k = kat(kutuB); if (kutuB.max.y > ICY + ENUST - .3) k[1] = 6; o.userData.kat = k; icKat.l.push(o);
  }
  icG.add(...ek); icKat.l.push(...ek);
}
$('#kalite').addEventListener('click', o => { const b = o.target.closest('button'); if (!b) return; b.dataset.k === 'oto' ? kalite.bastan() : kalite.koy(b.dataset.k); if (hafifMi() !== HAFIF) kalite.yenile(HAFIF ? 'Kenarların yumuşaması için sayfayı yenile.' : 'Tam hız için sayfayı yenile.'); });
$('#alanDer').checked = alanDer.acik; $('#alanDer').addEventListener('change', o => { alanDer.acik = o.target.checked; depo.koy('alanDer', alanDer.acik); BOLUMLER.film?.boz?.(); });
