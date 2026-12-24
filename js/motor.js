// Regras do jogo, sem tela.
(function (raiz) {
  const MODOS = { facil: { erros: 4, seg: 300 }, normal: { erros: 2, seg: 240 }, dificil: { erros: 0, seg: 210 } };
  const vazio = () => ({ vistas: {}, contestadas: [], zeradas: {} });

  // Prova do professor (423): 10 + 10 + 10 de conhecimentos gerais e 30 específicas.
  const partes = (modalidade) => modalidade === 'completa423'
    ? [['portugues', 10], ['legislacao', 10], ['edu', 10], ['esp423', 30]]
    : modalidade.startsWith('completa')
      ? [['portugues', 15], ['legislacao', 15], ['esp' + modalidade.slice(8), 30]]
      : [[modalidade, null]];

  const vivas = (versoes, progresso) => versoes.filter((v) => !(progresso?.contestadas || []).includes(v.id));

  function doTema(fichas, edital, tema, total, progresso) {
    const itens = edital.filter((i) => i.tema === tema).map((i) => i.n);
    const usaveis = fichas.filter((f) => f.tema === tema && vivas(f.versoes, progresso).length);
    // Na partida por tema: um por item, no mínimo 20. Na completa, o total é o da prova.
    return { itens, usaveis, total: total ?? Math.max(itens.length, 20), cobrirTodos: total === null };
  }

  function disponivel(fichas, edital, modalidade, progresso) {
    const motivos = [];
    for (const [tema, n] of partes(modalidade)) {
      const t = doTema(fichas, edital, tema, n, progresso);
      // Com menos fichas que questões, a mesma ficha volta com outra versão.
      const versoes = t.usaveis.reduce((s, f) => s + vivas(f.versoes, progresso).length, 0);
      if (versoes < t.total) motivos.push(`faltam ${t.total - versoes} questões de ${tema}`);
      const sem = t.itens.filter((i) => !t.usaveis.some((f) => f.item === i)).length;
      if (t.cobrirTodos && sem) motivos.push(`${sem} item(ns) do edital sem ficha em ${tema}`);
    }
    return { ok: !motivos.length, motivo: motivos.join('; ') };
  }

  function embaralhar(lista, rng) {
    const l = [...lista];
    for (let i = l.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [l[i], l[j]] = [l[j], l[i]];
    }
    return l;
  }

  function criarPartida({ fichas, edital, modalidade, modo, progresso = vazio(), rng = Math.random, agora = Date.now() }) {
    const pode = disponivel(fichas, edital, modalidade, progresso);
    if (!pode.ok) throw new Error(pode.motivo);
    const escolhidas = partes(modalidade).flatMap(([tema, n]) => {
      const t = doTema(fichas, edital, tema, n, progresso);
      const misturadas = embaralhar(t.usaveis, rng);
      const porItem = new Map();
      for (const f of misturadas) if (!porItem.has(f.item)) porItem.set(f.item, f);
      const primeiras = embaralhar([...porItem.values()], rng).slice(0, t.total);
      const lista = primeiras.concat(misturadas.filter((f) => !primeiras.includes(f)).slice(0, t.total - primeiras.length));
      const sobra = misturadas.flatMap((f) => Array(vivas(f.versoes, progresso).length - 1).fill(f));
      return lista.concat(embaralhar(sobra, rng).slice(0, t.total - lista.length));
    });
    const vistas = { ...progresso.vistas };
    const usadas = new Set();
    const questoes = embaralhar(escolhidas, rng).map((f) => {
      const boas = vivas(f.versoes, progresso).filter((v) => !usadas.has(v.id));
      const novas = boas.filter((v) => v.id !== vistas[f.id]);
      const v = embaralhar(novas.length ? novas : boas, rng)[0];
      usadas.add(v.id);
      vistas[f.id] = v.id;
      return { fichaId: f.id, versaoId: v.id, ordem: embaralhar([0, 1, 2, 3, 4], rng) };
    });
    return {
      partida: { modalidade, modo, questoes, pos: 0, erros: 0, inicio: agora, estado: 'jogando', ultima: null },
      progresso: { ...progresso, vistas },
    };
  }

  // Estudo por assunto: todas as versões não contestadas das fichas do assunto.
  function criarPartidaAssunto({ fichas, fichaIds, modo, progresso = vazio(), rng = Math.random, agora = Date.now() }) {
    const versoes = fichas.filter((f) => fichaIds.includes(f.id)).flatMap((f) => vivas(f.versoes, progresso).map((v) => [f.id, v.id]));
    const questoes = embaralhar(versoes, rng).map(([fichaId, versaoId]) => ({ fichaId, versaoId, ordem: embaralhar([0, 1, 2, 3, 4], rng) }));
    return { partida: { modalidade: 'assunto:' + fichaIds[0], fichaIds, modo, questoes, pos: 0, erros: 0, inicio: agora, estado: 'jogando', ultima: null } };
  }

  function responder(partida, fichas, escolha, agora = Date.now()) {
    if (partida.estado !== 'jogando') return partida;
    const q = partida.questoes[partida.pos];
    const v = fichas.find((f) => f.id === q.fichaId).versoes.find((x) => x.id === q.versaoId);
    const certaNaTela = q.ordem.indexOf(v.correta);
    const modo = MODOS[partida.modo];
    const estourou = agora - partida.inicio > modo.seg * 1000;
    const errou = estourou || escolha !== certaNaTela;
    const erros = partida.erros + (errou ? 1 : 0);
    return {
      ...partida, erros, estado: erros > modo.erros ? 'morta' : 'corrigindo',
      ultima: { versaoId: q.versaoId, escolha, certaNaTela, errou, estourou },
    };
  }

  function avancar(partida, agora, progresso) {
    if (partida.estado !== 'corrigindo') return { partida, progresso };
    if (partida.pos + 1 < partida.questoes.length) {
      return { partida: { ...partida, pos: partida.pos + 1, inicio: agora, estado: 'jogando', ultima: null }, progresso };
    }
    const zeradas = { ...progresso.zeradas, [`${partida.modalidade}|${partida.modo}`]: true };
    return { partida: { ...partida, estado: 'zerada' }, progresso: { ...progresso, zeradas } };
  }

  function contestar(partida, progresso) {
    const u = partida.ultima;
    if (!u || u.contestada || partida.estado === 'zerada') return { partida, progresso };
    return {
      partida: { ...partida, erros: partida.erros - (u.errou ? 1 : 0), estado: 'corrigindo', ultima: { ...u, contestada: true } },
      progresso: { ...progresso, contestadas: [...progresso.contestadas, u.versaoId] },
    };
  }

  const api = { MODOS, vazio, disponivel, criarPartida, criarPartidaAssunto, responder, avancar, contestar };
  if (typeof module !== 'undefined') module.exports = api;
  else raiz.Motor = api;
})(this);
