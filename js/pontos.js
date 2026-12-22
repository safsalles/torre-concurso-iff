// Pontos, níveis e ranking, sem tela.
(function (raiz) {
  const BASE = { facil: 10, normal: 15, dificil: 25 };
  const TITULOS = [['Calouro', 0], ['Aprendiz', 500], ['Estagiário', 1500], ['Assistente', 4000], ['Técnico', 8000], ['Analista', 15000], ['Aprovado', 30000]];
  const DOMINADO = 3;

  const ontem = (dia) => new Date(Date.parse(dia) - 86400000).toISOString().slice(0, 10);

  function recorde(lista, partida) {
    const outros = (lista || []).filter((r) => r.id !== partida.id);
    const { id, modalidade, modo, pontos } = partida;
    return (pontos > 0 ? [...outros, { id, modalidade, modo, pontos }] : outros)
      .sort((a, b) => b.pontos - a.pontos).slice(0, 5);
  }

  // Chamada logo depois de responder. `dia` no formato AAAA-MM-DD.
  function registrar(partida, progresso, dia) {
    const u = partida.ultima;
    const { fichaId } = partida.questoes[partida.pos];
    const antes = progresso.assuntos?.[fichaId] || { versoes: [], tent: 0, ok: 0 };
    const nova = !u.errou && !antes.versoes.includes(u.versaoId);
    const ganho = u.errou ? 0 : BASE[partida.modo] + 2 * Math.min(partida.serie || 0, 10);
    const assunto = { versoes: nova ? [...antes.versoes, u.versaoId] : antes.versoes, tent: antes.tent + 1, ok: antes.ok + (u.errou ? 0 : 1) };
    const d = progresso.dias || { ultimo: null, seguidos: 0 };
    const dias = d.ultimo === dia ? d : { ultimo: dia, seguidos: d.ultimo === ontem(dia) ? d.seguidos + 1 : 1 };
    const p = { ...partida, serie: u.errou ? 0 : (partida.serie || 0) + 1, pontos: (partida.pontos || 0) + ganho, ultima: { ...u, ganho, nova } };
    return {
      partida: p,
      progresso: {
        ...progresso, dias, pontos: (progresso.pontos || 0) + ganho,
        assuntos: { ...progresso.assuntos, [fichaId]: assunto }, recordes: recorde(progresso.recordes, p),
      },
    };
  }

  // Questão contestada não conta.
  function desfazer(partida, progresso) {
    const u = partida.ultima;
    if (u?.ganho === undefined || u.contestada) return { partida, progresso };
    const { fichaId } = partida.questoes[partida.pos];
    const a = progresso.assuntos[fichaId];
    const assunto = { versoes: u.nova ? a.versoes.filter((v) => v !== u.versaoId) : a.versoes, tent: a.tent - 1, ok: a.ok - (u.errou ? 0 : 1) };
    const p = { ...partida, pontos: partida.pontos - u.ganho };
    return {
      partida: p,
      progresso: {
        ...progresso, pontos: progresso.pontos - u.ganho,
        assuntos: { ...progresso.assuntos, [fichaId]: assunto }, recordes: recorde(progresso.recordes, p),
      },
    };
  }

  function titulo(pontos) {
    const i = TITULOS.findLastIndex(([, min]) => pontos >= min);
    const prox = TITULOS[i + 1];
    return { nome: TITULOS[i][0], proximo: prox ? prox[0] : null, faltam: prox ? prox[1] - pontos : 0 };
  }

  function nivelTema(fichas, progresso, tema) {
    const certas = fichas.filter((f) => f.tema === tema).map((f) => Math.min(DOMINADO, progresso.assuntos?.[f.id]?.versoes.length || 0));
    const total = certas.length;
    const fracao = total ? certas.reduce((s, n) => s + n, 0) / (DOMINADO * total) : 0;
    return { dominados: certas.filter((n) => n === DOMINADO).length, total, nivel: 1 + Math.floor(fracao * 9), fracao };
  }

  function pontoFraco(fichas, progresso) {
    let pior = null;
    for (const f of fichas) {
      const a = progresso.assuntos?.[f.id];
      if (!a || a.tent < 2 || a.ok === a.tent) continue;
      if (!pior || a.ok / a.tent < pior.ok / pior.tent) pior = { tema: f.tema, assunto: f.assunto, ok: a.ok, tent: a.tent };
    }
    return pior;
  }

  const api = { registrar, desfazer, titulo, nivelTema, pontoFraco };
  if (typeof module !== 'undefined') module.exports = api;
  else raiz.Pontos = api;
})(this);
