// O boneco que sobe a torre: 14 x 22 pixels, montado em camadas (cabelo atrás, corpo, rosto, cabelo, estampa).
(function (raiz) {
  const L = 14, A = 22;
  const TINTA = '#2a1a14';
  const PELES = ['#f6d7c3', '#eec1a0', '#d9a07a', '#b97a52', '#8d5a3b', '#5e3a26'];
  const CORES_CABELO = [['Preto', '#1f1611'], ['Castanho', '#5a3a22'], ['Loiro', '#e0b54a'], ['Ruivo', '#b5502a'], ['Grisalho', '#b8b2a8'], ['Rosa', '#e07aa8']];
  const CAMISAS = [['Vermelha', '#c8372d'], ['Azul', '#2f5fa8'], ['Verde', '#2f7f4f'], ['Amarela', '#e8b830'], ['Roxa', '#6b3fa0'], ['Preta', '#23201e'], ['Branca', '#f2efe8'], ['Laranja', '#e07a2a']];
  const CALCAS = [['Jeans', '#3b5a85'], ['Preta', '#23201e'], ['Cinza', '#6b6b6b'], ['Bege', '#c9b48a'], ['Branca', '#f2efe8'], ['Verde-oliva', '#5b6b3a']];
  const CABELOS = { curto: 'Curto', careca: 'Careca', black: 'Black power', longo: 'Longo', rabo: 'Rabo de cavalo', coque: 'Coque' };
  // Estampas 6 x 6 no peito (x 4 a 9, y 10 a 15).
  const ESTAMPAS = {
    caveira: ['.####.', '#.##.#', '######', '.####.', '.#..#.', '......'],
    dragao: ['#....#', '##..##', '######', '.####.', '..##..', '.##...'],
    raio: ['....##', '...##.', '..####', '...##.', '..##..', '.##...'],
    tridente: ['#.#.#.', '#.#.#.', '#####.', '..#...', '..#...', '..#...'],
  };
  const ROUPAS = { lisa: 'Lisa', vasco: 'Vasco', botafogo: 'Botafogo', caveira: 'Caveira', dragao: 'Dragão', raio: 'Raio de Zeus', tridente: 'Tridente de Poseidon' };
  const CLUBES = ['vasco', 'botafogo'];
  const CORPOS = { homem: 'Homem', mulher: 'Mulher' };
  const PADRAO = { corpo: 'homem', cabelo: 'curto', corCabelo: 1, pele: 2, roupa: 'lisa', camisa: 1, calca: 0 };

  function normalizar(c) {
    const n = { ...PADRAO, ...(c || {}) };
    const indice = (v, lista) => Number.isInteger(v) && v >= 0 && v < lista.length;
    if (!CORPOS[n.corpo]) n.corpo = PADRAO.corpo;
    if (!CABELOS[n.cabelo]) n.cabelo = PADRAO.cabelo;
    if (!ROUPAS[n.roupa]) n.roupa = PADRAO.roupa;
    if (!indice(n.corCabelo, CORES_CABELO)) n.corCabelo = PADRAO.corCabelo;
    if (!indice(n.pele, PELES)) n.pele = PADRAO.pele;
    if (!indice(n.camisa, CAMISAS)) n.camisa = PADRAO.camisa;
    if (!indice(n.calca, CALCAS)) n.calca = PADRAO.calca;
    return n;
  }

  const clara = (hex) => { const v = parseInt(hex.slice(1), 16); return ((v >> 16) * 299 + ((v >> 8) & 255) * 587 + (v & 255) * 114) / 1000 > 150; };

  function pixels(cfg) {
    const c = normalizar(cfg);
    const mapa = new Map();
    const pinta = (x, y, cor) => { if (x >= 0 && x < L && y >= 0 && y < A) mapa.set(x + ',' + y, cor); };
    const ret = (x, y, w, h, cor) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) pinta(i, j, cor); };
    const pele = PELES[c.pele], cabelo = CORES_CABELO[c.corCabelo][1];
    const clube = CLUBES.includes(c.roupa);
    const camisa = c.roupa === 'vasco' || c.roupa === 'botafogo' ? '#1c1c1c' : CAMISAS[c.camisa][1];
    const calca = clube ? '#1c1c1c' : CALCAS[c.calca][1];

    if (c.cabelo === 'longo') ret(3, 2, 8, 8, cabelo);
    // Corpo: sapatos, calça com as duas pernas, camisa com mangas, braços e pescoço.
    ret(3, 20, 3, 2, TINTA); ret(8, 20, 3, 2, TINTA);
    ret(4, 16, 6, 2, calca); ret(4, 18, 2, 2, calca); ret(8, 18, 2, 2, calca);
    ret(3, 9, 8, 7, camisa); ret(1, 9, 2, 3, camisa); ret(11, 9, 2, 3, camisa);
    ret(1, 12, 2, 3, pele); ret(11, 12, 2, 3, pele); ret(6, 8, 2, 1, pele);
    if (c.roupa === 'vasco') {
      for (let y = 9; y <= 15; y++) { pinta(3 + (y - 9), y, '#f2efe8'); pinta(4 + (y - 9), y, '#f2efe8'); }
      [[6, 11], [5, 12], [6, 12], [7, 12], [6, 13]].forEach(([x, y]) => pinta(x, y, '#c8372d'));
    }
    if (c.roupa === 'botafogo') {
      for (let y = 9; y <= 15; y++) for (let x = 3; x <= 10; x++) if (x % 2) pinta(x, y, '#f2efe8');
      [[7, 10], [6, 11], [7, 11], [8, 11], [7, 12]].forEach(([x, y]) => pinta(x, y, '#e8b830'));
    }
    const estampa = ESTAMPAS[c.roupa];
    if (estampa) {
      const cor = clara(camisa) ? TINTA : (c.roupa === 'caveira' ? '#f2efe8' : '#ffd84a');
      estampa.forEach((linha, j) => [...linha].forEach((ch, i) => ch === '#' && pinta(4 + i, 10 + j, cor)));
    }
    // Rosto com cantos arredondados, olhos e boca.
    ret(4, 2, 6, 6, pele);
    // Cantos arredondados: com cabelo longo, o canto mostra o cabelo de trás, não um buraco.
    [[4, 2], [9, 2], [4, 7], [9, 7]].forEach(([x, y]) => (c.cabelo === 'longo' ? pinta(x, y, cabelo) : mapa.delete(x + ',' + y)));
    pinta(5, 4, TINTA); pinta(8, 4, TINTA); pinta(6, 6, '#a0563e'); pinta(7, 6, '#a0563e');
    // Mulher: cílios, boca colorida e cintura marcada; roupas e cabelos são os mesmos para os dois.
    if (c.corpo === 'mulher') {
      pinta(5, 3, TINTA); pinta(8, 3, TINTA); pinta(6, 6, '#c8506a'); pinta(7, 6, '#c8506a');
      [13, 14].forEach((y) => { mapa.delete('3,' + y); mapa.delete('10,' + y); });
    }
    // Cabelo da frente.
    const topo = () => { ret(4, 1, 6, 2, cabelo); pinta(4, 3, cabelo); pinta(9, 3, cabelo); };
    if (c.cabelo === 'curto') topo();
    if (c.cabelo === 'longo') { topo(); pinta(5, 3, cabelo); }
    if (c.cabelo === 'rabo') { topo(); ret(10, 2, 2, 1, cabelo); ret(11, 3, 2, 4, cabelo); pinta(10, 2, '#c8372d'); }
    if (c.cabelo === 'coque') { topo(); ret(5, 0, 4, 1, cabelo); }
    if (c.cabelo === 'black') {
      ret(4, 0, 6, 1, cabelo); ret(3, 1, 8, 1, cabelo); ret(2, 2, 10, 1, cabelo);
      ret(2, 3, 2, 2, cabelo); ret(10, 3, 2, 2, cabelo); pinta(2, 5, cabelo); pinta(11, 5, cabelo); ret(4, 2, 6, 1, cabelo);
    }
    return [...mapa].map(([k, cor]) => { const [x, y] = k.split(',').map(Number); return [x, y, cor]; });
  }

  function desenhar(ctx, x0, y0, cfg, escala = 1) {
    for (const [x, y, cor] of pixels(cfg)) { ctx.fillStyle = cor; ctx.fillRect(x0 + x * escala, y0 + y * escala, escala, escala); }
  }

  // Quanto da torre já foi subido: lido vale 1/3, praticado 2/3, dominado 1.
  const PESO = { 'nao-lido': 0, lido: 1 / 3, praticado: 2 / 3, dominado: 1 };
  function subida(andares) {
    const itens = andares.flatMap((a) => a.itens);
    return itens.length ? itens.reduce((s, x) => s + (PESO[x.estado] || 0), 0) / itens.length : 0;
  }

  const Boneco = { L, A, CORPOS, PELES, CORES_CABELO, CAMISAS, CALCAS, CABELOS, ROUPAS, CLUBES, PADRAO, normalizar, pixels, desenhar, subida };
  if (typeof module !== 'undefined' && module.exports) module.exports = Boneco;
  else raiz.Boneco = Boneco;
})(typeof window !== 'undefined' ? window : globalThis);
