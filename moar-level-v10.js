/* MOAR DESIGN · photo alignment · V10 */
(() => {
  'use strict';
  if (!window.ResizeObserver || !window.MutationObserver || !window.CSS ||
      !CSS.supports('clip-path', 'polygon(0 0,100% 0,100% 100%,0 100%)') ||
      document.getElementById('moar-level-style')) return;
  const levels = {"ct-01.jpg":[1280,960,0.33,0.14,0.0,-0.84],"ct-02.jpg":[960,1280,-0.4,-0.4,1.07,0],"ct-03.jpg":[1280,960,1.1,1.1,-2.36,0],"ct-11.jpg":[960,1280,-0.41,-0.46,-1.01,0.66],"dg-01.jpg":[1280,960,-0.41,-0.38,-2.63,1.25],"dg-02.jpg":[960,1280,-0.27,-0.27,0.43,0],"dg-03.jpg":[960,1280,-0.25,-0.25,0.0,0],"mh-finished-01.jpg":[1280,720,0.52,0.52,1.37,0],"mh-finished-03.jpg":[1280,720,0.24,0.24,1.99,0],"mh-finished-05.jpg":[1280,720,0.12,0.12,-3.03,0],"mh-finished-11.jpg":[960,1280,-0.26,-0.26,-4.43,0],"mh-finished-14.jpg":[960,1280,-0.42,-0.35,-0.74,-0.61],"moar3/08afeb2479aa670175.webp":[1450,1146,0.34,0.27,-1.08,0],"moar3/1207ae62571a83f87f.webp":[820,1093,-0.14,-0.14,-0.57,0],"moar3/12e11d1dd9cab08258.webp":[1536,1024,0.13,0.13,0.0,0],"moar3/13c6f11314f9e1bfe3.webp":[2400,1800,0.13,0.34,-0.46,-0.87],"moar3/16aa688e3773281291.webp":[1141,1620,0.98,1.1,-0.74,1.0],"moar3/19c0b0f4cda99ba77c.webp":[1406,1874,0.21,0.21,-0.49,0],"moar3/1a26d475ee3632fbd9.webp":[1280,788,0.28,0.28,1.6,0],"moar3/1f0999399b0dc2d7cf.webp":[1086,1448,0.7,0.7,-0.62,0],"moar3/23384d40d23ce31db8.webp":[966,574,0.0,0.2,0.0,0],"moar3/2a4f514edf1e59eae0.webp":[820,903,-0.52,-0.52,-2.29,0],"moar3/2ce2f655e958a48239.webp":[1450,1088,0.9,0.9,-2.42,0],"moar3/3038488385af43465e.webp":[1275,1700,0.12,0.12,-4.4,0],"moar3/34dbe2d1283ba43d5d.webp":[1450,1523,-0.31,-0.31,-0.79,0],"moar3/34f8dca1f15dcb928f.webp":[1420,1775,0.28,0.28,-3.8,0],"moar3/3b94ce973470080ec1.webp":[966,644,0.13,0.13,-1.37,-1.67],"moar3/41187c4bc375f4241a.webp":[1163,1620,0.0,0,-0.44,0],"moar3/4524b7a304a30b7265.webp":[1381,1700,-0.2,-0.11,-0.46,-2.64],"moar3/5fb902d5cc144c7bc0.webp":[1450,1111,0.5,0.5,-2.4,0],"moar3/6906dc30b06925a46b.webp":[1420,805,-0.16,-0.16,-0.71,0],"moar3/69e476f958bb307921.webp":[1275,1700,-0.19,0,-1.88,1.7],"moar3/738f07fb96ff7783ab.webp":[1450,1035,-0.39,0.72,-1.77,-3.1],"moar3/79fef2b9276b976c21.webp":[960,1280,0.2,0.55,1.72,1.33],"moar3/7a0af5921501db5390.webp":[1450,1088,0.15,0.2,0.0,-0.66],"moar3/80ea41fdc3786dcdd7.webp":[1158,1358,-0.42,0.18,-2.72,0.85],"moar3/862dce04844226c45d.webp":[1406,1874,-0.5,-0.46,0.0,2.21],"moar3/8808525e26f32a388e.webp":[1439,1093,-0.22,-0.22,0.0,0],"moar3/8b7d8cd89b78ddaac0.webp":[1450,1576,0.0,0,-2.43,0],"moar3/903fa5c1b64b69ab06.webp":[966,726,0.0,0,-3.08,0],"moar3/98b22d0dcf67b0fd83.webp":[1086,1448,0.0,0,0.35,0.77],"moar3/9eeb3a2bcec2f8459a.webp":[1450,1088,0.0,0,-0.44,0],"moar3/a31a0a4f58b9c04700.webp":[1330,1620,0.0,0,-1.83,0],"moar3/a7237cd412e45c96be.webp":[1450,1088,-1.36,-1.36,-2.66,0],"moar3/acf11ce77b4b95498f.webp":[1215,1620,-0.33,-0.33,-0.98,0],"moar3/b407eb30a4e6550949.webp":[1450,1124,0.0,0,-0.86,0],"moar3/c69ce09c87f54f13ac.webp":[966,644,-0.79,-0.79,-1.75,0],"moar3/cd4b0a1be4bc83a781.webp":[966,544,0.26,0.44,0.0,0],"moar3/d152269fec01071e6e.webp":[1267,1620,0.45,0.45,0.59,0],"moar3/d3b48f884ae66d11d5.webp":[966,644,0.25,0.3,-1.05,1.07],"moar3/d411b2e84312d94182.webp":[1450,1088,0.0,0,-0.77,0],"moar3/d61cccc8ff864129b3.webp":[1450,1088,0.54,0.54,0.0,0],"moar3/db4046c529fd3bac09.webp":[1406,1874,-0.15,-0.18,0.0,-1.8],"moar3/dbb9401ba076fa2ba3.webp":[2320,1581,-0.35,-0.26,-1.52,-0.56],"moar3/e5666cc4696761b434.webp":[1183,1620,0.23,0.32,-2.1,0],"moar3/e7911d102ab9cf3134.webp":[2320,1548,0.19,0.21,0.0,1.43],"moar3/ee3ddeb9df147c6134.webp":[1215,1620,0.0,0,-0.33,0],"moar3/g7007.webp":[1680,1121,0.71,0.71,-0.36,0],"moar3/g7010.webp":[1260,1680,0.0,0,-1.12,2.77],"moar3/g7012.webp":[1680,1260,0.72,0.7,0.0,1.01],"moar3/g7013.webp":[1680,1260,0.54,0.54,1.4,0],"moar3/g7014.webp":[1680,1260,-0.33,-0.33,-0.71,0],"moar3/g7016.webp":[1260,1680,-0.93,-0.87,0.0,-0.48],"moar3/g7019.webp":[1260,1680,0.25,0.29,-0.52,0.53],"moar3/g7021.webp":[1680,1260,-0.12,-0.12,-0.62,0],"moar3/g7023.webp":[1680,1260,-0.66,-0.66,-3.93,0],"moar3/g7035.webp":[1313,1680,-0.42,-0.42,0.36,0],"moar3/g7038.webp":[1517,1680,-0.83,-0.66,-3.74,0],"moar3/g7039.webp":[1680,1169,-0.76,-0.76,-1.0,0],"moar3/g7041.webp":[1680,1260,0.81,0.98,0.93,-0.71],"moar3/g7043.webp":[1680,1260,0.97,0.93,0.0,2.16],"moar3/g7061.webp":[1260,1680,-0.55,-0.75,-2.84,0],"moar3/g7066.webp":[1260,1680,-0.87,-0.87,-2.93,0],"moar3/g7069.webp":[720,960,-0.27,-0.27,-1.66,0],"moar3/g7073.webp":[966,1028,0.4,0.4,-1.68,0],"moar3/g7080.webp":[1640,923,0.35,0.35,-3.55,0],"moar3/g7085.webp":[1151,1640,0.14,0.14,0.0,0],"moar3/g7087.webp":[1230,1640,0.12,0.23,-2.04,-1.25],"moar3/g7098.webp":[1640,1429,-0.3,0.17,-6.2,0],"moar3/g7107.webp":[1640,1312,0.67,0.67,-5.55,0],"moar3/g7111.webp":[1640,1543,-0.24,0,-3.56,0],"moar3/g7118.webp":[1250,1640,-0.24,-0.24,0.0,0],"moar3/g7120.webp":[1211,1640,0.27,0.36,-0.89,-1.21],"moar3/g7128.webp":[966,677,0.0,0,-1.14,-0.88],"moar3/g7135.webp":[966,1383,-0.29,-0.29,0.65,0],"moar3/g7143.webp":[1230,1640,0.62,0.62,-1.82,0],"moar3/g7146.webp":[1640,1230,0.0,0,-1.63,0],"moar3/g7153.webp":[1182,1640,0.37,0.37,-2.19,0],"moar3/g7157.webp":[1230,1640,-0.26,-0.26,-0.87,0],"moar3/g7165.webp":[1448,1086,0.0,0,0.41,-0.65],"moar3/g7168.webp":[1230,1640,0.26,0.26,-0.98,0],"moar3/g7169.webp":[1230,1640,-0.13,-0.14,-1.3,0],"moar3/g7171.webp":[1640,1230,0.0,0,-0.65,0.52],"moar3/g7173.webp":[1006,1640,0.0,0,-0.55,0],"moar3/g7174.webp":[1291,1640,-0.26,-0.33,0.77,2.4],"moar3/g7177.webp":[1640,1230,0.55,0.55,-3.82,0],"moar3/g7178.webp":[1230,1640,-0.65,-0.65,-1.28,0],"moar3/g7182.webp":[1640,1230,-0.15,-0.15,-2.69,0],"moar3/g7192.webp":[1230,1640,0.0,0,0.68,0],"moar3/g7196.webp":[1230,1640,-0.12,-0.12,0.0,0],"moar3/g7197.webp":[1230,1640,0.0,-0.25,-0.57,-2.41],"moar3/g7198.webp":[1230,1640,0.0,0,0.0,1.36],"moar3/z10-03.webp":[1920,1440,-0.2,-0.13,-1.03,2.12],"moar3/z9-0001.webp":[1680,1260,0.0,0,2.66,0],"moar3/z9-0007.webp":[1680,1260,-0.26,-0.19,0.78,-2.64],"moar3/z9-0015.webp":[1680,1260,0.12,0.12,0.46,0],"moar3/z9-0024.webp":[1680,1260,0.41,0.41,0.0,0],"moar3/z9-0034.webp":[1313,1680,-0.42,-0.42,0.36,0],"moar3/z9-0036.webp":[1381,1700,-0.2,-0.11,-0.46,-2.64],"moar3/z9-0038.webp":[1517,1680,-0.83,-0.66,-3.74,0],"moar3/z9-0041.webp":[1680,1169,-0.76,-0.76,-1.0,0],"moar3/z9-0043.webp":[1260,1680,0.21,0.21,1.6,0],"moar3/z9-0051.webp":[1680,1260,0.81,0.98,0.93,-0.71],"moar3/z9-0055.webp":[1680,1260,0.97,0.93,0.0,2.16],"moar3/z9-0059.webp":[1260,1680,0.14,0.14,1.3,0],"moar3/z9-0066.webp":[1260,1680,0.2,0.2,-4.8,0],"moar3/z9-0076.webp":[1275,1700,-0.19,0,-1.88,1.7],"moar3/z9-0079.webp":[1275,1700,0.12,0.12,-4.4,0],"moar3/z9-0089.webp":[1380,1840,0.35,0.35,0.0,0],"moar3/z9-0093.webp":[2150,1613,0.2,0.2,0.0,0],"moar3/z9-0097.webp":[1840,1380,0.35,0.38,0.0,1.38],"moar3/z9-0101.webp":[1380,1840,-0.44,-0.44,0.0,0],"moar3/z9-0111.webp":[1380,1840,0.0,0,-3.13,0],"moar3/z9-0129.webp":[1260,1680,-0.55,-0.75,-2.84,0],"moar3/z9-0131.webp":[1680,1260,0.26,0.26,0.87,0],"moar3/z9-0139.webp":[1260,1680,-0.86,-0.86,-0.98,0],"moar3/z9-0150.webp":[1260,1680,-0.87,-0.87,-2.93,0],"moar3/z9-0162.webp":[720,960,-0.19,-0.19,0.0,0],"moar3/z9-0166.webp":[966,1424,0.0,0,0.65,-1.37],"moar3/z9-0169.webp":[1640,1230,0.0,0,-1.58,0],"moar3/z9-0182.webp":[1231,1640,-0.47,-0.31,0.0,-1.15],"moar3/z9-0186.webp":[1640,923,0.21,0.21,-4.86,0],"moar3/z9-0201.webp":[1230,1640,-1.06,-1.06,-3.51,0],"moar3/z9-0205.webp":[1230,1640,-0.22,-0.22,-4.98,0],"moar3/z9-0208.webp":[1230,1640,-0.19,-0.18,0.75,0],"moar3/z9-0215.webp":[1202,1640,0.0,0,0.0,-1.26],"moar3/z9-0217.webp":[1049,1640,0.0,0,1.02,0],"moar3/z9-0227.webp":[1640,1102,0.26,0,2.29,-0.96],"moar3/z9-0230.webp":[923,1640,-0.16,0,0.0,0],"moar3/z9-0239.webp":[966,1288,-1.45,-1.45,-3.79,0],"moar3/z9-0243.webp":[1640,1094,0.0,0,0.42,0],"moar3/z9-0260.webp":[1060,1484,0.0,0,0.51,0],"moar3/z9-0264.webp":[1282,460,0.0,-0.26,0.41,0.97],"moar3/z9-0283.webp":[1230,1640,-0.22,-0.22,0.34,0],"moar3/z9-0287.webp":[1153,1640,0.0,0,0.0,1.84],"moar3/z9-0313.webp":[1230,1640,-0.34,-0.34,0.0,0],"moar3/z9-0324.webp":[1640,1094,0.0,0,0.63,-0.5],"moar3/z9-0327.webp":[1640,1094,0.54,0.54,1.31,0],"moar3/z9-0344.webp":[1640,1230,0.47,0.47,0.0,0],"moar3/z9-0347.webp":[1640,1230,0.0,0,-2.01,-2.4],"moar3/z9-0348.webp":[1640,1230,-0.29,-0.12,-1.57,0],"moar3/z9-0389.webp":[1230,1640,0.36,0.36,0.0,0],"moar3/z9-0395.webp":[1229,1640,0.14,0,0.0,0],"moar3/z9-0401.webp":[1230,1640,-0.6,-0.6,0.0,0],"moar3/z9-0422.webp":[1086,1448,0.0,0,0.38,0],"moar3/z9-0457.webp":[1230,1640,-0.14,-0.14,-0.83,0],"moar3/z9-0500.webp":[1282,1640,0.25,0,-2.28,0],"moar3/z9-0550.webp":[1230,1640,0.0,0,-1.24,0],"moar3/z9-0555.webp":[1230,1640,0.0,0,-1.74,0],"moar3/z9-0558.webp":[1640,1640,-0.72,-0.72,1.35,0],"moar3/z9-0586.webp":[1640,1230,0.0,0,-0.42,0],"moar3/z9-0589.webp":[1640,1230,0.0,0,-0.92,0],"moar3/z9-0597.webp":[1230,1640,-0.21,-0.36,0.0,-1.65],"sl-01.jpg":[1400,1050,1.83,0.12,4.5,0],"sl-03.jpg":[1050,1400,0.84,0.68,-11.9,0],"sl-05.jpg":[1050,1400,0.84,0.79,-4.55,0],"ss-01.webp":[2160,1215,0.0,0.21,0.0,-1.81],"ss-04.webp":[2160,1215,-0.23,-0.31,0.63,-1.96],"ss-07.webp":[2160,1215,0.0,0,-1.39,-0.59],"ss-09.webp":[1536,2048,-0.36,-0.36,-1.99,0],"ss-14.webp":[1536,2048,0.0,0,-1.78,0]};
  const root = new URL('./', location.href).href;
  const css = document.createElement('style');
  css.id = 'moar-level-style';
  css.textContent = [
    'img[data-moar-level]{transform:var(--ml-transform)!important;transform-origin:var(--ml-origin)!important;clip-path:var(--ml-clip)!important;transition-property:filter,opacity,scale!important}',
    '.canvasInner:has(>img[data-moar-level]){overflow:hidden}',
    '@media (hover:hover){.card:hover img[data-moar-level]{scale:1.045}#jinsan a:hover img[data-moar-level],.shots button:hover img[data-moar-level]{scale:1.028}[data-compare]:hover img[data-moar-level]{scale:1.036}.sample15 button:hover img[data-moar-level]{scale:1.04}}'
  ].join('\n');
  document.head.appendChild(css);

  const active = new Map();
  const clear = im => {
    if (!im.hasAttribute('data-moar-level')) return;
    im.removeAttribute('data-moar-level');
    for (const k of ['--ml-transform','--ml-origin','--ml-clip']) im.style.removeProperty(k);
  };
  const source = im => {
    if (!im.isConnected || !im.hasAttribute('src') || im.hasAttribute('srcset')) return;
    if (im.closest('picture,.source15,.tilt1,.tilt44,#filmstrip,#covers,[data-slide],[data-full]')) return;
    const url = im.src.split(/[?#]/)[0];
    if (!url.startsWith(root)) return;
    const rel = url.slice(root.length);
    if (!Object.prototype.hasOwnProperty.call(levels, rel)) return;
    // Legacy galleries already rotate these frames when the layout changes.
    const no = im.closest('[data-no]')?.dataset.no;
    if (im.style.transform || im.style.clipPath ||
       (no && (/^(sl|dg)\d+$/.test(no) || /^b(1|2|[4-9]|10|11)$/.test(no))) ||
       im.closest('#choices [data-no]') ||
       (/^(dg|sl)-\d+\.jpg$/i.test(rel) && im.closest('.card'))) return;
    return levels[rel];
  };
  const slope = degrees => Math.tan(degrees * Math.PI / 180);
  function layout(im) {
    const setting = active.get(im);
    if (!setting || !im.isConnected || im.style.transform || im.style.clipPath) return clear(im);
    const [iw,ih,a,b,ka,kb] = setting;
    if (im.naturalWidth && (im.naturalWidth!==iw || im.naturalHeight!==ih)) return clear(im);
    const parent = im.parentElement, cs = getComputedStyle(im), fit = cs.objectFit;
    const w = parseFloat(cs.width), h = parseFloat(cs.height);
    if (!(w>0 && h>0 && im.clientWidth && im.clientHeight)) return clear(im);
    const clipped = /^(hidden|clip)$/.test(getComputedStyle(parent).overflowX);
    if ((!clipped && (!parent.classList.contains('canvasInner') || !CSS.supports('selector(:has(>img))'))) ||
        (fit!=='cover' && fit!=='contain') || parseFloat(cs.borderTopWidth) || parseFloat(cs.borderLeftWidth)) return clear(im);
    const fraction = cs.objectPosition.match(/^([0-9.]+)% ([0-9.]+)%$/);
    if (!fraction) return clear(im);
    const scale = (fit==='contain' ? Math.min : Math.max)(w/iw,h/ih);
    const W=iw*scale, H=ih*scale, tw=Math.min(w,W), th=Math.min(h,H);
    const dx=(w-W)*(+fraction[1]/100-.5), dy=(h-H)*(+fraction[2]/100-.5);
    const ox=w/2+(fit==='contain'?dx:0), oy=h/2+(fit==='contain'?dy:0);
    const p=slope(kb)/H, q=slope(ka)/W;
    const x=slope(a)-(fit==='cover'?q*dx:0), y=slope(b)+(fit==='cover'?p*dy:0);
    const den=1+x*y;
    // Inverse-map the visible frame. The smallest safe zoom prevents corner gaps.
    const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,t])=>{
      const u=s*tw/2, v=t*th/2, X=(u+x*v)/den, Y=(v-y*u)/den;
      return [X,Y,p*X+q*Y];
    });
    const Z=Math.max(1,...corners.map(([u,v,l])=>Math.max(Math.abs(2*u/tw),Math.abs(2*v/th))+l))+.003;
    if (!Number.isFinite(Z) || Z>1.19) return clear(im);
    const coords=corners.map(([u,v,l])=>
      ((ox+u/(Z-l))*100/w).toFixed(5)+'% '+((oy+v/(Z-l))*100/h).toFixed(5)+'%');
    im.style.setProperty('--ml-transform','matrix3d('+[Z,Z*y,0,p,-Z*x,Z,0,q,0,0,1,0,0,0,0,1]+')');
    im.style.setProperty('--ml-origin',ox+'px '+oy+'px');
    im.style.setProperty('--ml-clip','polygon('+coords.join(',')+')');
    im.setAttribute('data-moar-level','');
  }
  const sizes = new ResizeObserver(rows=>rows.forEach(({target})=>layout(target)));
  function sync(im){
    const setting=source(im);
    if (setting===active.get(im)) return;
    if (active.delete(im)) {sizes.unobserve(im); clear(im)}
    if (setting) {active.set(im,setting); sizes.observe(im)}
  }
  function scan(node){
    if (node.nodeType!==1) return;
    if (node.tagName==='IMG') sync(node);
    else node.querySelectorAll('img').forEach(sync);
  }
  const changes = new MutationObserver(rows=>{
    for (const row of rows) {
      if (row.type==='attributes') sync(row.target);
      else {row.removedNodes.forEach(scan);row.addedNodes.forEach(scan)}
    }
  });
  changes.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src','srcset']});
  document.addEventListener('load',e=>{if(active.has(e.target))layout(e.target)},true);
  scan(document.body);
})();
