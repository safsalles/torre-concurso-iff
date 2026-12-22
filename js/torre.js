// A torre da tela inicial: cada andar é uma matéria, cada janela um assunto, a prova no topo.
// Tudo é medido em "pixels do jogo"; o canvas é ampliado sem suavizar.
(function (raiz) {
  const COLS = 9, JW = 4, JH = 5, GAP = 3, CHAO = 14, SALA = 18, CEU = 34;
  const COR = {
    ceu: ['#7ec8f0', '#9ed6f2', '#bfe4f4'], sol: '#fff7c2',
    pedra: '#b0563a', pedraC: '#c96a4a', pedraE: '#7d3826', junta: '#8e432c',
    chao: '#5aa04a', chaoE: '#3e7a35', morro: '#6fb35a', escada: '#e8d6a8',
  };
  const JANELA = { 'nao-lido': '#3a2a2a', lido: '#7fb8ff', praticado: '#ff9d3a', dominado: '#ffe066' };

  function andarAtual(andares) {
    const i = andares.findIndex((a) => a.itens.some((x) => x.estado !== 'dominado'));
    return i < 0 ? andares.length : i;
  }

  // extra: céu a mais no alto, para a torre ficar menor quando a tela é estreita.
  function planta(andares, W = 160, extra = 0) {
    const tw = COLS * (JW + GAP) + GAP + 6, tx = Math.round(W / 2 - tw / 2);
    const alturas = andares.map((a) => Math.ceil(a.itens.length / COLS) * (JH + GAP) + GAP + 8);
    const H = CHAO + alturas.reduce((s, h) => s + h, 0) + SALA + CEU + Math.max(0, Math.round(extra));
    let y = H - CHAO;
    const pisos = [], janelas = [];
    andares.forEach((a, k) => {
      y -= alturas[k];
      pisos.push({ y, h: alturas[k], nome: a.nome });
      a.itens.forEach((x, i) => janelas.push({
        x: tx + 3 + GAP + (i % COLS) * (JW + GAP), y: y + 6 + Math.floor(i / COLS) * (JH + GAP),
        w: JW, h: JH, id: x.id, estado: x.estado, andar: k,
      }));
    });
    return { W, H, tx, tw, pisos, janelas, topo: { y: y - SALA, h: SALA } };
  }

  // O que está sob um toque: a janela (com folga de 1 pixel), senão o andar, senão nada.
  function tocar(p, x, y) {
    const j = p.janelas.find((q) => x >= q.x - 1 && x < q.x + q.w + 1 && y >= q.y - 1 && y < q.y + q.h + 1);
    if (j) return { id: j.id, andar: j.andar };
    if (x < p.tx || x >= p.tx + p.tw) return null;
    const k = p.pisos.findIndex((q) => y >= q.y && y < q.y + q.h);
    if (k >= 0) return { id: null, andar: k };
    return y >= p.topo.y && y < p.topo.y + p.topo.h ? { id: null, andar: p.pisos.length } : null;
  }

  // Pés do boneco: altura 0 é o chão, 1 é a porta da sala da prova (aí ele sai da escada e fica na porta).
  function pes(p, altura) {
    const base = p.pisos.length ? p.pisos[0].y + p.pisos[0].h : p.H - CHAO;
    const porta = p.topo.y + p.topo.h;
    const a = Math.max(0, Math.min(1, altura || 0));
    return { x: a >= 1 ? Math.round(p.tx + p.tw / 2 - 7) : p.tx + p.tw - 5, y: Math.round(base - a * (base - porta)) };
  }

  function desenhar(cv, andares, W = 160, op = {}) {
    const p = planta(andares, W, op.extra), { H, tx, tw } = p, c = cv.getContext('2d');
    const px = (x, y, w, h, cor) => { c.fillStyle = cor; c.fillRect(Math.floor(x), Math.floor(y), w, h); };
    cv.width = W; cv.height = H;
    const faixa = H / COR.ceu.length;
    COR.ceu.forEach((cor, i) => px(0, i * faixa, W, faixa + 1, cor));
    for (let i = 1; i < COR.ceu.length; i++) for (let x = 0; x < W; x += 2) px(x + (i % 2), i * faixa - 1, 1, 1, COR.ceu[i]);
    for (let yy = -6; yy <= 6; yy++) for (let xx = -6; xx <= 6; xx++) if (xx * xx + yy * yy <= 36) px(W - 30 + xx, 22 + yy, 1, 1, COR.sol);
    for (let x = 0; x < W; x++) { const h = 10 + Math.sin(x / 13) * 4 + Math.sin(x / 5) * 1.5; px(x, H - CHAO - h, 1, h, COR.morro); }
    px(0, H - CHAO, W, CHAO, COR.chao);
    for (let x = 0; x < W; x += 3) px(x, H - CHAO, 1, 1, COR.chaoE);

    p.pisos.forEach(({ y, h }) => {
      px(tx, y, tw, h, COR.pedra);
      for (let yy = y + 3; yy < y + h; yy += 4) for (let xx = tx + ((yy / 4) % 2 ? 0 : 3); xx < tx + tw; xx += 6) px(xx, yy, 1, 1, COR.junta);
      px(tx, y, 2, h, COR.pedraC); px(tx + tw - 2, y, 2, h, COR.pedraE);
      px(tx - 2, y, tw + 4, 3, COR.pedraE);
    });
    p.janelas.forEach((j) => {
      px(j.x, j.y, j.w, j.h, JANELA[j.estado] || JANELA['nao-lido']);
      if (j.estado === 'dominado') px(j.x, j.y, j.w, 1, '#fff3b0');
    });

    // Sala da prova, ameias e bandeira.
    const t = p.topo.y;
    px(tx + 6, t, tw - 12, SALA, COR.pedra); px(tx + 6, t, 2, SALA, COR.pedraC); px(tx + tw - 8, t, 2, SALA, COR.pedraE);
    px(tx + tw / 2 - 5, t + 6, 10, 12, '#2a1a14'); px(tx + tw / 2 - 4, t + 7, 8, 11, '#d9a441');
    for (let xx = tx + 2; xx < tx + tw - 2; xx += 6) px(xx, t - 4, 4, 4, COR.pedra);
    px(tx + 2, t - 1, tw - 4, 2, COR.pedraE);
    const bx = tx + tw / 2;
    px(bx, t - 26, 1, 22, '#d8d0c0'); px(bx + 1, t - 26, 10, 6, '#e0463c'); px(bx + 1, t - 21, 8, 2, '#b8322a');

    // Escada pela lateral e o boneco na altura que já subiu.
    const base = p.pisos[0] ? p.pisos[0].y + p.pisos[0].h : H - CHAO;
    for (let yy = t + SALA; yy < base; yy += 3) px(tx + tw, yy, 4, 1, COR.escada);
    const B = raiz.Boneco;
    if (B) { const f = pes(p, op.altura); B.desenhar(c, f.x, f.y - B.A, op.boneco || B.PADRAO, 1); }
    return p;
  }

  const Torre = { andarAtual, planta, tocar, pes, desenhar, JANELA };
  if (typeof module !== 'undefined' && module.exports) module.exports = Torre;
  else raiz.Torre = Torre;
})(typeof window !== 'undefined' ? window : globalThis);
