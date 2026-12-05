// Gerador de figuras SVG simples para as questões e a teoria
const F = (() => {
  const ink = '#1C2A4A', acc = '#D9502B', blue = '#1F6F8B';
  const defs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="${ink}"/></marker><marker id="ahr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="${acc}"/></marker></defs>`;
  const t = (x, y, s, c = ink, a = 'middle', w = 700) => s ? `<text x="${x}" y="${y}" fill="${c}" font-family="Trebuchet MS,sans-serif" font-size="15" font-weight="${w}" text-anchor="${a}">${s}</text>` : '';
  const svg = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${defs}${inner}</svg>`;

  // Triângulo retângulo: ângulo θ embaixo à esquerda, ângulo reto embaixo à direita
  function right(o = {}) {
    return svg(280, 175, `
      <polygon points="30,145 240,145 240,30" fill="#DCEEF3" stroke="${ink}" stroke-width="2.5"/>
      <rect x="226" y="131" width="14" height="14" fill="none" stroke="${ink}" stroke-width="1.5"/>
      <path d="M75,145 A45,45 0 0 0 69,124" fill="none" stroke="${acc}" stroke-width="2"/>
      ${t(92, 136, o.ang, acc)}
      ${t(120, 78, o.hip, ink, 'end')}
      ${t(250, 92, o.co, ink, 'start')}
      ${t(135, 166, o.ca)}
      ${o.top ? t(240, 22, o.top, blue) : ''}`);
  }
  // Triângulo qualquer ABC: c = AB (base), b = AC (esquerda), a = BC (direita)
  function tri(o = {}) {
    const C = o.obtuse ? [70, 40] : [120, 30];
    return svg(290, 185, `
      <polygon points="30,150 260,150 ${C[0]},${C[1]}" fill="#FBE3D9" stroke="${ink}" stroke-width="2.5"/>
      ${o.A ? `<path d="M70,150 A40,40 0 0 0 ${o.obtuse ? '45,113' : '58,118'}" fill="none" stroke="${acc}" stroke-width="2"/>` : ''}
      ${t(o.obtuse ? 64 : 82, 140, o.A, acc, 'start')}
      ${o.B ? `<path d="M222,150 A38,38 0 0 1 ${o.obtuse ? '228,136' : '228,131'}" fill="none" stroke="${acc}" stroke-width="2"/>${t(212, 140, o.B, acc, 'end')}` : ''}
      ${t(22, 166, o.nA === false ? '' : 'A')}${t(268, 166, o.nA === false ? '' : 'B')}${t(C[0], C[1] - 8, o.nA === false ? '' : 'C')}
      ${t(145, 172, o.c)}
      ${t((30 + C[0]) / 2 - 8, (150 + C[1]) / 2, o.b, ink, 'end')}
      ${t((260 + C[0]) / 2 + 10, (150 + C[1]) / 2, o.a, ink, 'start')}`);
  }
  // Dois vetores a partir da mesma origem
  function vec(o = {}) {
    const ang = (o.ang ?? 60) * Math.PI / 180, ox = 50, oy = 150, L1 = o.L1 || 190, L2 = o.L2 || 120;
    const ux = ox + L2 * Math.cos(ang), uy = oy - L2 * Math.sin(ang);
    const vx = ox + L1, vy = oy;
    const rx = vx + (ux - ox), ry = uy;
    const res = o.R ? `<line x1="${ux}" y1="${uy}" x2="${rx}" y2="${ry}" stroke="${ink}" stroke-dasharray="5 4"/><line x1="${vx}" y1="${vy}" x2="${rx}" y2="${ry}" stroke="${ink}" stroke-dasharray="5 4"/><line x1="${ox}" y1="${oy}" x2="${rx}" y2="${ry}" stroke="${acc}" stroke-width="3" marker-end="url(#ahr)"/>${t((ox + rx) / 2 + 8, (oy + ry) / 2 - 6, o.R, acc, 'start')}` : '';
    const right = o.ang === 90 ? `<rect x="${ox}" y="${oy - 14}" width="14" height="14" fill="none" stroke="${ink}"/>` : `<path d="M${ox + 34},${oy} A34,34 0 0 0 ${ox + 34 * Math.cos(ang)},${oy - 34 * Math.sin(ang)}" fill="none" stroke="${blue}" stroke-width="2"/>${t(ox + 48, oy - 10, (o.ang ?? 60) + '°', blue, 'start')}`;
    const W = Math.max(rx, vx, ux) + 60;
    return svg(W, 180, `${res}
      <line x1="${ox}" y1="${oy}" x2="${vx}" y2="${vy}" stroke="${ink}" stroke-width="3" marker-end="url(#ah)"/>
      <line x1="${ox}" y1="${oy}" x2="${ux}" y2="${uy}" stroke="${ink}" stroke-width="3" marker-end="url(#ah)"/>
      ${right}${t(vx - 10, oy + 22, o.v)}${t(ux - 12, uy + 4, o.u, ink, 'end')}<circle cx="${ox}" cy="${oy}" r="4" fill="${ink}"/>`);
  }
  // Paralelepípedo
  function box(o = {}) {
    return svg(280, 170, `
      <polygon points="40,60 190,60 230,30 80,30" fill="#EAF4F7" stroke="${ink}" stroke-width="2"/>
      <polygon points="190,60 230,30 230,120 190,150" fill="#CFE5EC" stroke="${ink}" stroke-width="2"/>
      <rect x="40" y="60" width="150" height="90" fill="#DCEEF3" stroke="${ink}" stroke-width="2"/>
      ${t(115, 168, o.c)}${t(225, 150, o.l, ink, 'start')}${t(32, 110, o.h, ink, 'end')}`);
  }
  // Cilindro
  function cyl(o = {}) {
    return svg(220, 190, `
      <path d="M50,40 L50,150 A60,16 0 0 0 170,150 L170,40" fill="#DCEEF3" stroke="${ink}" stroke-width="2"/>
      <ellipse cx="110" cy="40" rx="60" ry="16" fill="#EAF4F7" stroke="${ink}" stroke-width="2"/>
      <path d="M50,150 A60,16 0 0 1 170,150" fill="none" stroke="${ink}" stroke-dasharray="5 4"/>
      <line x1="110" y1="40" x2="170" y2="40" stroke="${acc}" stroke-width="2"/>${t(140, 34, o.r, acc)}
      ${t(180, 100, o.h, ink, 'start')}`);
  }
  // Vetores horizontais numa malha (lista de [inicio, deslocamento, nome])
  function grid(list) {
    let g = '';
    for (let x = 0; x <= 10; x++) g += `<line x1="${20 + x * 24}" y1="10" x2="${20 + x * 24}" y2="${10 + list.length * 36 + 10}" stroke="#E2D7C1"/>`;
    for (let y = 0; y <= list.length * 1.5 + .5; y += .75) g += `<line x1="20" y1="${10 + y * 24}" x2="260" y2="${10 + y * 24}" stroke="#E2D7C1"/>`;
    list.forEach(([s, d, n], i) => {
      const y = 34 + i * 36, x1 = 20 + s * 24, x2 = x1 + d * 24;
      g += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${ink}" stroke-width="3" marker-end="url(#ah)"/>${t((x1 + x2) / 2, y - 6, n, acc)}`;
    });
    return svg(280, 20 + list.length * 36 + 10, g);
  }
  // Bloco puxado por força inclinada
  function block(o = {}) {
    const a = (o.ang || 60) * Math.PI / 180, x0 = 130, y0 = 120, L = 110;
    const x1 = x0 + L * Math.cos(a), y1 = y0 - L * Math.sin(a);
    return svg(290, 170, `
      <line x1="10" y1="150" x2="280" y2="150" stroke="${ink}" stroke-width="2"/>
      <rect x="60" y="95" width="70" height="55" fill="#FBE3D9" stroke="${ink}" stroke-width="2"/>
      <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${acc}" stroke-width="3" marker-end="url(#ahr)"/>
      <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="${ink}" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#ah)"/>
      <line x1="${x1}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${ink}" stroke-dasharray="3 3"/>
      <path d="M${x0 + 30},${y0} A30,30 0 0 0 ${x0 + 30 * Math.cos(a)},${y0 - 30 * Math.sin(a)}" fill="none" stroke="#1F6F8B" stroke-width="2"/>
      ${t(x0 + 40, y0 - 8, (o.ang || 60) + '°', '#1F6F8B', 'start')}${t(x1 + 6, y1 + 4, o.F, acc, 'start')}${t((x0 + x1) / 2, y0 + 20, o.fx || 'Fx')}`);
  }
  return { right, tri, vec, box, cyl, grid, block };
})();
