(function () {
  const CHAVE = 'jogo-concurso-iff';
  const NOMES = { portugues: 'Português', legislacao: 'Legislação', esp402: 'Específicas 402', esp305: 'Específicas 305', completa402: 'Prova completa 402', completa305: 'Prova completa 305' };
  const ROTULOS = { facil: 'Fácil', normal: 'Normal', dificil: 'Difícil' };
  const { MODOS } = Motor;
  const fichas = window.FICHAS || [];
  let guardado = null, semSalvar = false;
  try { guardado = localStorage.getItem(CHAVE); } catch { semSalvar = true; }
  let { progresso, partida, aviso } = Salvar.carregar(guardado, fichas);
  if (semSalvar) aviso = 'Este navegador não deixa salvar: o progresso se perde ao fechar.';
  let relogio;

  let nuvem = null;
  const salvar = () => {
    const texto = Salvar.serializar(progresso, partida), quando = Date.now();
    if (!semSalvar) try { localStorage.setItem(CHAVE, texto); localStorage.setItem(CHAVE + '-quando', quando); } catch { /* sem espaço: segue sem salvar */ }
    nuvem?.gravar(texto, quando);
  };
  const $ = (id) => document.getElementById(id);

  // Todo texto entra por textContent: o banco nunca é interpretado como HTML.
  function el(tag, props, ...filhos) {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...filhos.filter(Boolean));
    return e;
  }
  const botao = (texto, aoClicar, props, ...filhos) => el('button', { type: 'button', textContent: texto, onclick: aoClicar, ...props }, ...filhos);
  const mostrar = (...nos) => { clearInterval(relogio); window.onresize = null; $('tela').className = ''; $('tela').replaceChildren(...nos.filter(Boolean)); };
  const questaoAtual = () => {
    const q = partida.questoes[partida.pos];
    const f = fichas.find((x) => x.id === q.fichaId);
    return { q, f, v: f.versoes.find((x) => x.id === q.versaoId) };
  };

  // ---------- Tela inicial: a torre ----------
  const PROVA = new Date(2027, 3, 4);
  const ANDARES = [['portugues', 'Português'], ['legislacao', 'Legislação'], ['esp402', 'Gestão 402'], ['esp305', 'Técnico 305']];
  const tempoTxt = (seg) => `${Math.floor(seg / 60)} min${seg % 60 ? ' ' + (seg % 60) + ' s' : ''}`;
  let escolha = null;

  function inicio() {
    const andares = ANDARES.map(([tema, nome]) => ({ tema, nome,
      itens: fichas.filter((f) => f.tema === tema).map((f) => ({ id: f.id, estado: estadoFicha(f.id) })) }));
    const k = Torre.andarAtual(andares);
    if (!escolha) escolha = { modalidade: andares[k]?.tema || 'completa402', modo: 'normal' };
    const lugar = k < andares.length ? `Você está no andar ${k + 1}, ${andares[k].nome}. A prova fica no topo.`
      : 'Você chegou à sala da prova: hora do simulado completo.';
    const pontos = progresso.pontos || 0;
    const titulo = Pontos.titulo(pontos);
    const faltam = Math.max(0, Math.ceil((PROVA - new Date()) / 864e5));
    const vencidas = Leitura.hoje(BIB(), progresso, hoje()).revisar.length;
    const fraco = Pontos.pontoFraco(fichas, progresso);
    const recordes = progresso.recordes || [];
    const zeradas = Object.keys(progresso.zeradas).map((x) => x.split('|')).filter(([a]) => NOMES[a]).map(([a, b]) => `${NOMES[a]} (${ROTULOS[b]})`);

    const tagsMat = el('div', { className: 'tags' }), tagsModo = el('div', { className: 'tags' });
    const motivo = el('p', { className: 'fraco' });
    const subir = botao('', () => {
      if (emCurso() && !subir.dataset.confirma) {
        subir.dataset.confirma = 1;
        subir.textContent = 'Descartar a partida em curso e subir de novo';
        return;
      }
      iniciar(escolha.modalidade, escolha.modo);
    });
    const tag = (texto, on, ir) => botao(texto, ir, { className: on ? 'tag on' : 'tag', ariaPressed: String(on) });
    const desenharEscolha = () => {
      tagsMat.replaceChildren(...Object.entries(NOMES).map(([v, t]) => tag(t, v === escolha.modalidade, () => { escolha.modalidade = v; desenharEscolha(); })));
      tagsModo.replaceChildren(...Object.entries(MODOS).map(([v, m]) => tag(`${ROTULOS[v]} · ${m.erros} erro(s) · ${tempoTxt(m.seg)}`, v === escolha.modo, () => { escolha.modo = v; desenharEscolha(); })));
      const r = Motor.disponivel(fichas, EDITAL, escolha.modalidade, progresso);
      delete subir.dataset.confirma;
      subir.disabled = !r.ok;
      subir.textContent = `Subir: partida de ${NOMES[escolha.modalidade]} (${ROTULOS[escolha.modo]})`;
      motivo.textContent = r.ok ? '' : 'Ainda não dá para jogar: ' + r.motivo + '.';
    };
    const itens = [
      emCurso() && botao(`Continuar: ${nomePartida()}, questão ${partida.pos + 1}`, jogo),
      subir,
      botao('Treinar um assunto', porAssunto),
      botao('Ler na bíblia', biblia),
      vencidas > 0 && botao(`Revisar hoje (${vencidas} vencida${vencidas > 1 ? 's' : ''})`, porAssunto),
    ].filter(Boolean);
    itens[0].classList.add('primeiro');
    const hud = (rotulo, valor) => el('span', {}, rotulo, el('b', { textContent: valor }));

    const cv = el('canvas', { role: 'img', ariaLabel: `Torre do concurso. ${lugar} Toque numa janela para abrir o assunto.` });
    const ceu = el('div', { className: 'ceu' }, cv);
    mostrar(ceu, el('div', { className: 'painel' },
      el('h1', {}, 'Torre do', el('br'), 'concurso IFF'),
      el('p', { textContent: lugar }),
      aviso && el('p', { className: 'fraco', textContent: aviso }),
      el('div', { className: 'hud' },
        hud('Pontos', String(pontos)), hud('Título', titulo.nome),
        hud('Sequência', `${progresso.dias?.seguidos || 0} dia(s)`), hud('Prova em', `${faltam} dias`)),
      titulo.proximo && el('p', { className: 'fraco', textContent: `Faltam ${titulo.faltam} pontos para ${titulo.proximo}.` }),
      el('ul', { className: 'menu' }, ...itens.map((b) => el('li', {}, b))),
      motivo,
      el('span', { className: 'rotulo', textContent: 'Matéria' }), tagsMat,
      el('span', { className: 'rotulo', textContent: 'Dificuldade' }), tagsModo,
      el('span', { className: 'rotulo', textContent: 'Janelas da torre' }),
      el('p', { className: 'legenda' }, ...Object.entries(ESTADOS).map(([e, v]) => el('span', { className: `ponto ${e}`, textContent: v }))),
      fraco && el('p', {}, el('strong', { textContent: 'Ponto fraco: ' }), `${fraco.assunto} (${fraco.ok} acerto(s) em ${fraco.tent} tentativas)`),
      el('span', { className: 'rotulo', textContent: 'Melhores partidas' }),
      recordes.length
        ? el('ol', { className: 'recordes' }, ...recordes.map((r) => el('li', { textContent: `${r.pontos} pontos · ${NOMES[r.modalidade]}, ${ROTULOS[r.modo]}` })))
        : el('p', { className: 'fraco', textContent: 'Jogue uma partida para entrar aqui.' }),
      el('p', { className: 'fraco', textContent: 'Já zerado: ' + (zeradas.join(', ') || 'nada ainda') }),
    ));
    $('tela').className = 'casa';
    desenharEscolha();
    aviso = '';

    // O canvas acompanha o formato do céu: a largura em pixels do jogo sai da proporção da tela.
    let p, W;
    const pintar = () => {
      const H = Torre.planta(andares).H;
      W = Math.max(110, Math.round(H * ceu.clientWidth / Math.max(1, ceu.clientHeight)));
      p = Torre.desenhar(cv, andares, W);
      ceu.querySelectorAll('.rotulo').forEach((x) => x.remove());
      const rotulos = [...p.pisos.map((q, i) => [q.y + q.h / 2, andares[i].nome, i === k]), [p.topo.y + p.topo.h / 2, 'Prova 04/04', k === andares.length]];
      for (const [y, nome, aqui] of rotulos) ceu.append(el('span', { className: aqui ? 'rotulo aqui' : 'rotulo', textContent: nome,
        style: `right:${(100 - (p.tx - 4) / W * 100).toFixed(2)}%;top:${(y / p.H * 100).toFixed(2)}%` }));
    };
    cv.onclick = (ev) => {
      const r = cv.getBoundingClientRect();
      const t = Torre.tocar(p, (ev.clientX - r.left) / r.width * W, (ev.clientY - r.top) / r.height * p.H);
      if (!t) return;
      if (t.id) return abrirAssunto(t.id);
      escolha.modalidade = t.andar < andares.length ? andares[t.andar].tema : 'completa402';
      desenharEscolha();
      subir.focus();
    };
    pintar();
    window.onresize = pintar;
  }

  const nomePartida = () => NOMES[partida.modalidade] || 'Assunto: ' + (fichas.find((f) => f.id === partida.fichaIds?.[0])?.assunto || '');
  const emCurso = () => partida && ['jogando', 'corrigindo'].includes(partida.estado);

  function iniciar(modalidade, modo) {
    ({ partida, progresso } = Motor.criarPartida({ fichas, edital: EDITAL, modalidade, modo, progresso }));
    salvar();
    jogo();
  }

  const hoje = () => new Date().toLocaleDateString('sv-SE');
  const TEMAS = { portugues: ['Português'], legislacao: ['Legislação'], esp402: ['Gestão (402)'], esp305: ['Técnico (305)'] };
  const barra = (fracao) => el('div', { className: 'barra' }, el('div', { style: `width:${Math.round(fracao * 100)}%` }));

  function responder(escolha) {
    const antes = partida;
    partida = Motor.responder(partida, fichas, escolha, Date.now());
    if (partida !== antes) ({ partida, progresso } = Pontos.registrar(partida, progresso, hoje()));
    if (partida !== antes && partida.ultima.errou) progresso = Leitura.errouNoJogo(progresso, window.BIBLIA || {}, partida.questoes[partida.pos].fichaId, hoje());
    salvar();
    jogo();
  }

  // Sair no meio da questão pausa: ao voltar, o relógio da questão recomeça.
  function sair() {
    if (partida.estado === 'jogando' && !partida.ultima) partida = { ...partida, pausada: true };
    salvar();
    inicio();
  }

  function jogo() {
    if (partida.estado === 'zerada') return fim();
    if (partida.pausada) { partida = { ...partida, pausada: false, inicio: Date.now() }; salvar(); }
    const { q, f, v } = questaoAtual();
    const u = partida.ultima;
    const modo = MODOS[partida.modo];
    const tempo = el('span', { className: 'tempo' });
    const alternativas = q.ordem.map((original, i) => botao(`${'ABCDE'[i]}) ${v.alternativas[original]}`, () => responder(i), {
      disabled: !!u,
      className: 'alt' + (u && i === u.certaNaTela ? ' certa' : u && i === u.escolha && u.errou ? ' marcada' : ''),
    }));
    const vidas = Math.max(0, modo.erros - partida.erros);
    mostrar(
      el('div', { className: 'topo' },
        el('span', { textContent: `${nomePartida()} · questão ${partida.pos + 1} de ${partida.questoes.length}` }),
        el('span', { textContent: `erros que ainda cabem: ${vidas} · ${partida.pontos || 0} pontos` }), tempo),
      barra(partida.pos / partida.questoes.length),
      el('p', { className: 'enunciado', textContent: v.enunciado }),
      ...alternativas,
      u && correcao(q, v),
      el('p', {}, botao(u ? 'Sair' : 'Pausar e sair', sair)),
    );
    if (u) return;
    const tique = () => {
      const resta = Math.ceil(modo.seg - (Date.now() - partida.inicio) / 1000);
      if (resta < 0) return responder(null);
      tempo.textContent = `${Math.floor(resta / 60)}:${String(resta % 60).padStart(2, '0')}`;
    };
    relogio = setInterval(tique, 500);
    tique();
  }

  function correcao(q, v) {
    const u = partida.ultima;
    const pedeFalsa = v.tipo === 'incorreta';
    const titulo = u.contestada ? 'Questão contestada: não conta e não volta a aparecer.'
      : u.estourou ? 'Tempo esgotado.' : !u.errou ? `Acertou! +${u.ganho} pontos`
      : pedeFalsa ? 'Errou. A questão pedia a frase FALSA, e a que você marcou é verdadeira.' : 'Errou.';
    const porque = (rotulo, i) => el('p', {}, el('strong', { textContent: `${rotulo} (${'ABCDE'[i]}): ` }),
      v.alternativas[q.ordem[i]], el('br', {}), v.porques[q.ordem[i]]);
    const abrir = (texto, ...nos) => el('details', {}, el('summary', { textContent: texto }), ...nos);
    const mostradas = [u.certaNaTela, ...(u.errou ? [u.escolha] : [])];
    const outras = [0, 1, 2, 3, 4].filter((i) => !mostradas.includes(i));
    const simples = window.SIMPLES?.[q.fichaId] && el('p', { className: 'simples' }, el('strong', { textContent: 'Em palavras simples: ' }), SIMPLES[q.fichaId]);
    const morta = partida.estado === 'morta';
    return el('div', { className: 'correcao' },
      el('p', {}, el('strong', { textContent: titulo })),
      u.errou && u.escolha !== null && u.escolha !== u.certaNaTela && porque('Você marcou', u.escolha),
      porque(pedeFalsa ? 'A falsa era a' : 'Certa', u.certaNaTela),
      simples && (u.errou ? simples : abrir('Acertei no chute: explicar', simples)),
      abrir(pedeFalsa ? 'Por que as outras são verdadeiras' : 'Por que as outras não são a resposta', ...outras.map((i) => porque('Letra', i))),
      reler(q, v),
      abrir('Ver a regra', el('p', { textContent: v.trecho }), el('p', { className: 'fraco', textContent: v.fonte + (v.inedita ? ' · questão inédita' : '') })),
      morta && el('p', { textContent: 'Fim da partida. Você volta à questão 1, com versões novas.' }),
      !u.contestada && botao('Contestar', () => {
        ({ partida, progresso } = Pontos.desfazer(partida, progresso));
        ({ partida, progresso } = Motor.contestar(partida, progresso));
        salvar();
        jogo();
      }),
      ' ',
      morta ? botao('Recomeçar', () => {
        const { modalidade, modo } = partida;
        if (partida.fichaIds) return praticar(partida.fichaIds);
        const r = Motor.disponivel(fichas, EDITAL, modalidade, progresso);
        if (r.ok) return iniciar(modalidade, modo);
        partida = null; aviso = r.motivo; salvar(); inicio();
      }) : botao('Próxima', () => {
        ({ partida, progresso } = Motor.avancar(partida, Date.now(), progresso));
        salvar();
        jogo();
      }),
    );
  }

  function fim() {
    mostrar(
      el('h1', { textContent: 'Zerou!' }),
      el('p', { textContent: `${nomePartida()}, modo ${ROTULOS[partida.modo]}, com ${partida.erros} erro(s).` }),
      partida.fichaIds ? botao('Voltar ao assunto', () => abrirAssunto(partida.fichaIds[0])) : botao('Voltar ao início', inicio),
    );
  }

  // ---------- Abas: Por assunto e Bíblia ----------
  const BIB = () => window.BIBLIA || {};
  const ESTADOS = { 'nao-lido': 'não lido', lido: 'lido', praticado: 'praticado', dominado: 'dominado' };
  const entradaDe = (fichaId) => Object.keys(BIB()).find((k) => BIB()[k].fichas.includes(fichaId));
  const fichaPorId = (id) => fichas.find((f) => f.id === id);
  // Assunto sem leitura escrita ainda: estado só pelo jogo.
  function estadoFicha(fichaId) {
    const id = entradaDe(fichaId);
    if (id) return Leitura.estado(BIB()[id], id, progresso);
    const a = progresso.assuntos?.[fichaId];
    return a?.versoes.length >= 3 ? 'praticado' : a?.tent ? 'lido' : 'nao-lido';
  }

  function abas(atual) {
    const itens = [['jogar', 'Jogar', inicio], ['assunto', 'Por assunto', porAssunto], ['biblia', 'Bíblia', biblia]];
    return el('nav', { className: 'abas' }, ...itens.map(([id, texto, ir]) =>
      botao(texto, ir, { className: id === atual ? 'aba ativa' : 'aba', ariaCurrent: id === atual ? 'page' : null })));
  }

  // Texto da bíblia: **negrito**, quebra de linha e linhas "- " viram lista. Nada é lido como HTML.
  function texto(t) {
    const linha = (s) => s.split('**').map((parte, i) => (i % 2 ? el('strong', { textContent: parte }) : parte));
    const nos = [];
    let lista = null;
    for (const l of String(t || '').split('\n')) {
      if (l.startsWith('- ')) { lista = lista || el('ul'); lista.append(el('li', {}, ...linha(l.slice(2)))); continue; }
      if (lista) { nos.push(lista); lista = null; }
      if (l.trim()) nos.push(el('p', {}, ...linha(l)));
    }
    if (lista) nos.push(lista);
    return nos;
  }

  function tabela(cab, linhas) {
    return el('div', { className: 'rolar' }, el('table', {},
      el('thead', {}, el('tr', {}, ...cab.map((c) => el('th', { textContent: c })))),
      el('tbody', {}, ...linhas.map((l) => el('tr', {}, ...l.map((c) => el('td', {}, ...texto(c))))))));
  }

  function porAssunto() {
    const dia = hoje();
    const h = Leitura.hoje(BIB(), progresso, dia);
    const nome = (id) => BIB()[id].titulo;
    const item = (id, rotulo) => botao(`${rotulo}: ${nome(id)}`, () => abrirAssunto(BIB()[id].fichas[0]), { className: 'indice' });
    const porTema = Object.entries(TEMAS).map(([tema, [nomeTema]]) => {
      const lista = fichas.filter((f) => f.tema === tema);
      const dom = lista.filter((f) => estadoFicha(f.id) === 'dominado').length;
      return el('section', { className: 'caixa' },
        el('h2', { textContent: nomeTema }),
        el('div', { className: 'fraco', textContent: `${dom} de ${lista.length} dominados` }),
        el('div', { className: 'mapa' }, ...lista.map((f) => {
          const e = estadoFicha(f.id);
          return botao(f.assunto, () => abrirAssunto(f.id), { className: `celula ${e}`, title: ESTADOS[e] });
        })));
    });
    mostrar(
      abas('assunto'),
      el('h1', { textContent: 'Estudar por assunto' }),
      el('div', { className: 'caixa' }, el('strong', { textContent: 'Hoje' }),
        !h.revisar.length && !h.novos.length && el('p', { className: 'fraco', textContent: 'Nada vencido. Escolha um assunto no mapa.' }),
        ...h.revisar.map((id) => item(id, 'Revisar')), ...h.novos.map((id) => item(id, 'Ler'))),
      el('p', { className: 'legenda' }, ...Object.entries(ESTADOS).map(([k, v]) => el('span', { className: `ponto ${k}`, textContent: v }))),
      ...porTema,
    );
  }

  function abrirAssunto(fichaId) {
    const f = fichaPorId(fichaId);
    const id = entradaDe(fichaId);
    const ids = id ? BIB()[id].fichas : [fichaId];
    const n = fichas.filter((x) => ids.includes(x.id)).reduce((s, x) => s + x.versoes.length, 0);
    const l = id && progresso.leitura?.[id];
    const e = estadoFicha(fichaId);
    mostrar(
      abas('assunto'),
      el('h1', { textContent: id ? BIB()[id].titulo : f.assunto }),
      el('p', {}, el('span', { className: `ponto ${e}`, textContent: ESTADOS[e] }),
        l ? el('span', { className: 'fraco', textContent: ` · próxima revisão: ${l.proxima.split('-').reverse().join('/')}` }) : null),
      el('div', { className: 'caixa passos' },
        id ? botao(l ? 'Reler na bíblia' : '1. Ler na bíblia', () => ler(id), { className: l ? '' : 'principal' })
          : el('p', { className: 'fraco', textContent: 'A leitura deste assunto ainda não foi escrita.' }),
        id && botao(l ? 'Revisar agora (checagem)' : '2. Checagem: acerte 4 de 5', () => checagem(id)),
        botao(`${id ? '3. ' : ''}Praticar as ${n} questões`, () => praticar(ids), { className: l || !id ? 'principal' : '' })),
      window.SIMPLES?.[fichaId] && el('details', {}, el('summary', { textContent: 'Revisão em 1 minuto' }), el('p', { className: 'simples', textContent: SIMPLES[fichaId] })),
      el('p', {}, botao('Voltar ao mapa', porAssunto)),
    );
  }

  function praticar(ids) {
    ({ partida } = Motor.criarPartidaAssunto({ fichas, fichaIds: ids, modo: 'facil', progresso }));
    salvar();
    jogo();
  }

  function biblia() {
    const escritas = Object.keys(BIB());
    mostrar(
      abas('biblia'),
      el('h1', { textContent: 'Bíblia' }),
      el('p', { className: 'fraco', textContent: `${escritas.length} assunto(s) escrito(s). Cada leitura termina numa checagem: o assunto só conta como lido se você acertar 4 de 5.` }),
      ...Object.entries(TEMAS).map(([tema, [nomeTema]]) => {
        const lista = escritas.filter((id) => fichaPorId(BIB()[id].fichas[0])?.tema === tema);
        return lista.length && el('section', { className: 'caixa' }, el('h2', { textContent: nomeTema }),
          ...lista.map((id) => {
            const b = BIB()[id], e = Leitura.estado(b, id, progresso);
            return botao('', () => ler(id), { className: 'alt indice' },
              el('span', { className: `ponto ${e}` }), ` ${b.titulo} `, el('span', { className: 'fraco', textContent: `· ${b.minutos} min` }));
          }));
      }),
    );
  }

  function ler(id, ancora) {
    const b = BIB()[id];
    const secao = (s) => el('section', { id: 'sec-' + s.id, className: 'secao' },
      el('h3', {}, s.titulo, s.artigos ? el('span', { className: 'fraco', textContent: ` (${s.artigos})` }) : null),
      ...texto(s.texto),
      ...(s.lei || []).map((x) => el('blockquote', {}, ...texto(x.texto), el('cite', { textContent: x.ref }))),
      s.quadro && tabela(s.quadro.cab, s.quadro.linhas),
      s.pare && el('details', { className: 'pare' }, el('summary', { textContent: 'Pare e responda: ' + s.pare.p }), ...texto(s.pare.r)));
    mostrar(
      abas('biblia'),
      el('article', { className: 'leitura' },
        el('h1', { textContent: b.titulo }),
        el('p', { className: 'fraco', textContent: `${b.edital} · cargos ${b.cargos.join(' e ')} · ${b.minutos} min de leitura` }),
        el('p', { className: 'caixa' }, el('strong', { textContent: 'Na prova cai: ' }), b.naProva),
        el('div', { className: 'caixa' }, el('strong', { textContent: 'Antes de ler, chute (não vale ponto):' }), el('ol', {}, ...b.antes.map((p) => el('li', { textContent: p })))),
        el('h2', { textContent: 'A ideia em uma frase' }), ...texto(b.ideia),
        b.esquema && el('pre', { className: 'esquema', textContent: b.esquema }),
        el('h2', { textContent: 'Termos que você precisa' }),
        el('dl', {}, ...b.termos.flatMap(([t, d]) => [el('dt', { textContent: t }), el('dd', {}, ...texto(d))])),
        ...b.secoes.map(secao),
        b.vizinho && el('div', { className: 'caixa' }, el('strong', { textContent: 'Vizinho que confunde' }), ...texto(b.vizinho)),
        b.caso && el('section', {}, el('h2', { textContent: 'No IF: ' + b.caso.titulo }), el('ol', {}, ...b.caso.passos.map((p) => el('li', {}, ...texto(p))))),
        b.banca?.length && el('section', {}, el('h2', { textContent: 'Como a AOCP cobra' }), tabela(['Troca', 'Por quê'], b.banca)),
        b.macete && el('p', { className: 'simples' }, el('strong', { textContent: 'Macete: ' }), ...texto(b.macete).flatMap((p) => [...p.childNodes])),
        el('div', { className: 'caixa passos' },
          botao('Fazer a checagem (acerte 4 de 5)', () => checagem(id), { className: 'principal' }),
          botao('Praticar as questões deste assunto', () => praticar(b.fichas)),
          botao('Voltar', biblia)),
      ),
    );
    if (ancora) document.getElementById('sec-' + ancora)?.scrollIntoView({ block: 'start' });
    else scrollTo(0, 0);
  }

  function checagem(id) {
    const b = BIB()[id];
    const itens = [...b.checagem].sort(() => Math.random() - 0.5).slice(0, 5).map((c) => {
      const opcoes = c.tipo === 'vf' ? [['Verdadeiro', c.certa === true], ['Falso', c.certa === false]]
        : c.alts.map((a, i) => [a, i === 0]).sort(() => Math.random() - 0.5);
      return { ...c, opcoes, marcada: null };
    });
    const caixas = itens.map((c, n) => {
      const bt = c.opcoes.map(([t], i) => botao(t, () => {
        c.marcada = i;
        bt.forEach((x, j) => x.classList.toggle('escolhida', j === i));
        corrigir.disabled = itens.some((x) => x.marcada === null);
      }, { className: 'alt' }));
      c.botoes = bt;
      c.caixa = el('div', { className: 'caixa' }, el('p', { textContent: `${n + 1}. ${c.p}` }), ...bt);
      return c.caixa;
    });
    const corrigir = botao('Corrigir', () => {
      const acertos = itens.filter((c) => c.opcoes[c.marcada][1]).length;
      for (const c of itens) {
        c.botoes.forEach((x, j) => { x.disabled = true; if (c.opcoes[j][1]) x.classList.add('certa'); else if (j === c.marcada) x.classList.add('marcada'); });
        const s = b.secoes.find((x) => x.id === c.secao);
        c.caixa.append(el('p', { className: 'fraco', textContent: c.porque }), s && botao('Reler: ' + s.titulo, () => ler(id, s.id)));
      }
      const r = Leitura.checar(progresso, id, acertos, itens.length, hoje());
      progresso = r.progresso;
      salvar();
      const l = progresso.leitura?.[id];
      corrigir.replaceWith(el('div', { className: 'caixa' },
        el('strong', { textContent: `${acertos} de ${itens.length}. ` + (r.passou ? (r.ganho ? `+${r.ganho} pontos.` : 'Passou.') : 'Ainda não: releia as seções indicadas e tente de novo.') }),
        l && el('p', { className: 'fraco', textContent: `Próxima revisão: ${l.proxima.split('-').reverse().join('/')}` }),
        el('p', {}, botao('Praticar as questões', () => praticar(b.fichas), { className: 'principal' }), ' ', botao('Voltar ao assunto', () => abrirAssunto(b.fichas[0])))));
    }, { className: 'principal', disabled: true });
    mostrar(abas('biblia'), el('h1', { textContent: 'Checagem: ' + b.titulo }), ...caixas, corrigir);
    scrollTo(0, 0);
  }

  // Na correção: se o assunto tem leitura e a questão aponta para uma seção, oferece reler.
  function reler(q, v) {
    const id = entradaDe(q.fichaId);
    const s = id && BIB()[id].secoes.find((x) => x.id === BIB()[id].mapa?.[v.id]);
    return s && el('p', {}, botao('Reler na bíblia: ' + s.titulo, () => ler(id, s.id)));
  }

  async function ligar() {
    // Página antiga em cache pode não carregar a torre: busca o arquivo antes de desenhar.
    if (!window.Torre) await new Promise((ok) => document.head.append(el('script', { src: 'js/torre.js?v=' + Date.now(), onload: ok, onerror: ok })));
    if (!window.claude?.use) return inicio();
    mostrar(el('p', { textContent: 'Carregando seu progresso…' }));
    nuvem = await Nuvem.abrir(window.claude);
    const quandoLocal = semSalvar ? 0 : Number(localStorage.getItem(CHAVE + '-quando')) || 0;
    if (nuvem?.remoto && nuvem.remoto.quando > quandoLocal) {
      ({ progresso, partida, aviso } = Salvar.carregar(nuvem.remoto.texto, fichas));
    } else if (nuvem && quandoLocal) {
      nuvem.gravar(guardado, quandoLocal);
    }
    if (nuvem && semSalvar) aviso = '';
    if (!nuvem && !semSalvar) aviso = 'Seu progresso fica salvo neste navegador.';
    inicio();
  }
  ligar();
})();
