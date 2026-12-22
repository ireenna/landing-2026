/* Перегородка між «Для тебе, якщо…» і «Що всередині»:
   мереживо-зубчики + нитка перлин, яку Олександр намалював сам (телефон, ширина 375).
   Телефон: усе масштабується разом із шириною екрана (як cqw).
   ПК: лінія розтягується по ширині, хвилі по висоті — помірно, перлини 16 px.
   ⚠ Мереживо поки з піна на борді Іри — перед запуском замінити своїм (Nano Banana). */
(function(){
  const PTS = [[1.0, -14.67], [4.43, -14.67], [7.86, -14.67], [11.86, -14.67], [14.71, -13.53], [17.57, -12.38], [21.57, -11.81], [24.43, -10.67], [27.29, -9.53], [30.14, -7.81], [32.43, -5.53], [35.29, -3.81], [37.0, -0.96], [39.86, 0.76], [42.14, 3.04], [43.86, 5.9], [45.57, 8.76], [49.57, 11.62], [52.43, 13.33], [55.29, 14.47], [59.29, 14.47], [63.29, 14.47], [67.29, 14.47], [71.86, 14.47], [77.0, 15.62], [81.0, 15.62], [84.43, 15.62], [88.43, 15.04], [91.29, 13.33], [95.29, 10.47], [98.14, 7.62], [102.14, 3.62], [105.0, 0.76], [107.86, -2.1], [111.86, -3.81], [114.71, -6.1], [117.57, -7.81], [120.43, -8.96], [123.29, -10.67], [126.14, -11.81], [130.14, -13.53], [133, -16.38], [135.86, -18.67], [138.71, -20.38], [141.57, -22.67], [144.43, -24.38], [148.43, -24.38], [152.43, -24.38], [156.43, -24.38], [159.29, -22.1], [162.14, -20.38], [166.14, -16.96], [169, -15.24], [171.86, -12.38], [173.57, -9.53], [174.71, -6.67], [177.57, -2.67], [179.86, 0.76], [181.57, 3.62], [183.86, 6.47], [186.71, 10.47], [189.57, 13.9], [192.43, 16.76], [197.57, 20.76], [202.14, 24.19], [207.29, 28.76], [211.29, 32.19], [214.14, 33.9], [217.57, 36.76], [221.57, 39.04], [225, 41.9], [229, 43.62], [234.14, 45.9], [238.14, 45.9], [241.57, 47.04], [248.43, 47.04], [252.43, 47.04], [259.86, 46.47], [267.29, 45.33], [271.86, 44.19], [274.71, 43.04], [279.29, 41.9], [282.14, 40.76], [285.57, 39.62], [290.71, 38.47], [295.86, 37.9], [300.43, 34.47], [303.86, 33.9], [306.71, 32.76], [312.43, 31.62], [317, 30.47], [324.43, 28.19], [331.86, 27.04], [338.14, 25.33], [349, 24.19], [354.71, 23.04], [358.14, 21.9], [363.86, 20.76], [367.29, 20.76], [370.71, 20.76], [373.57, 22.47], [376.43, 25.33], [381, 29.9], [390.14, 41.33], [396.43, 47.62], [405, 56.19], [413, 64.19]], BEADS = [[74, 90], [80, 90], [34, 90], [79, 90], [78, 90], [29, 90], [78, 90], [76, 90], [80, 90], [27, 90], [79, 90], [75, 90], [97, 90], [102, 90], [82, 90], [75, 90], [30, 90], [78, 90], [78, 90], [78, 90], [28, 90], [85, 90], [74, 90], [104, 90], [80, 90], [73, 90], [28, 100], [81, 100], [75, 100], [76, 100], [77, 100], [33, 100], [75, 100], [72, 100], [74, 100], [106, 100], [77, 100], [101, 100], [99, 100], [77, 100], [102, 100], [37, 100], [73, 100], [73, 100], [73, 100], [103, 100], [73, 100], [79, 100], [134, 100], [77, 100]], BASE = 375, SIZE = 11;
  const LACE = 'img/seam/merezhyvo-pinterest.jpg';
  const ins = document.getElementById('inside'); if (!ins) return;
  const wrap = document.createElement('div'); wrap.className = 'seam'; wrap.setAttribute('aria-hidden', 'true');
  const fit = document.querySelector('.fit'); let nx = fit && fit.nextElementSibling; while (nx && nx.tagName !== 'SECTION') nx = nx.nextElementSibling;
  (nx || ins).parentNode.insertBefore(wrap, nx || ins);   /* шов завжди одразу після «Для тебе, якщо…», хоч би який блок ішов далі */

  function lace(W, bh){
    const sc = bh / (0.19 * 600), L = 600 * sc, k = 7;
    const a = `${(-k*0.2126).toFixed(3)} ${(-k*0.7152).toFixed(3)} ${(-k*0.0722).toFixed(3)} 0 ${k}`;
    return `<svg class="seam-lace" width="${W}" height="${bh}" viewBox="0 0 ${W} ${bh}" style="top:${-bh*0.3}px">
      <defs><pattern id="slp" patternUnits="userSpaceOnUse" width="${L}" height="${bh}"><image href="${LACE}" y="${-0.415*600*sc}" width="${L}" height="${L}"/></pattern>
      <filter id="slf" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  ${a}"/></filter>
      <mask id="slm" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${bh}"><rect width="${W}" height="${bh}" fill="url(#slp)" filter="url(#slf)"/></mask>
      <filter id="sls" x="-5%" y="-20%" width="110%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#4A0F1D" flood-opacity=".22"/></filter></defs>
      <g filter="url(#sls)"><rect width="${W}" height="${bh}" fill="url(#slp)" mask="url(#slm)"/></g></svg>`;
  }
  function strand(pts, bead, gap){ gap = gap || 0; let sd = 7;   /* gap — лише для міні-бус у блоці «чому саме»; шви без прогалин */
    const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    let sm = pts.map((p, i) => { let x = 0, y = 0, n = 0;
      for (let j = Math.max(0, i-3); j <= Math.min(pts.length-1, i+3); j++){ x += pts[j][0]; y += pts[j][1]; n++; } return [x/n, y/n]; });
    sm[0] = pts[0]; sm[sm.length-1] = pts[pts.length-1];
    const L = [0]; for (let i = 1; i < sm.length; i++) L.push(L[i-1] + Math.hypot(sm[i][0]-sm[i-1][0], sm[i][1]-sm[i-1][1]));
    const tot = L[L.length-1], H0 = BEADS[0][1], set = BEADS.map((b, i) => i).filter(i => BEADS[i][1] === H0);
    const k = bead / 70; let pos = 0, n = 0, j = 1, g = '';
    while (true){
      const bi = set[n % set.length], w = BEADS[bi][0]*k, h = BEADS[bi][1]*k, c = pos + w/2;
      if (c > tot) break;
      while (j < L.length - 1 && L[j] < c) j++;
      const t = (c - L[j-1]) / Math.max(1e-6, L[j] - L[j-1]);
      const x = sm[j-1][0] + (sm[j][0]-sm[j-1][0])*t, y = sm[j-1][1] + (sm[j][1]-sm[j-1][1])*t;
      const a0 = sm[Math.max(0, j-3)], a1 = sm[Math.min(sm.length-1, j+2)];
      const ang = Math.atan2(a1[1]-a0[1], a1[0]-a0[0]) * 180 / Math.PI;
      g += `<image href="img/seam/beads/b${bi}.png" x="${(-w/2).toFixed(1)}" y="${(-h/2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${ang.toFixed(1)})"/>`;
      let gp = 0;                                                   /* «збиті» буси: купками впритул, де-не-де по одній, де-не-де порожньо */
      if (gap){ const q = rnd(); gp = q < .35 ? 0 : q < .88 ? bead * (.3 + 1.1 * rnd()) : bead * (2.2 + 2.3 * rnd());   /* 21.12: менш збиті */ }
      pos += w + gp; n++;
    }
    return `<svg class="seam-pearls" width="1" height="1" style="filter:drop-shadow(0 ${bead*0.18}px ${bead*0.2}px rgba(74,15,29,.28))">${g}</svg>`;
  }
  let lastW = 0;
  function render(){
    const W = ins.offsetWidth; if (W === lastW) return; lastW = W;
    const pc = false, s = W / BASE;
    const ys = pc ? Math.min(s, 1.7) : s, bead = pc ? 16 : SIZE * s, bh = pc ? 70 : 42 * s;
    wrap.innerHTML = lace(W, bh) + strand(PTS.map(p => [p[0]*s, p[1]*ys]), bead);
  }
  window.seamStrand = (pts, bead, gap) => strand(pts, bead, gap); window.seamPTS = PTS;
  render(); addEventListener('resize', render);
})();
