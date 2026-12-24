// Acrescenta às fichas as versões novas de dados/mais-*.js: { idDaFicha: [{ tipo, enunciado, alts: [[texto, porquê] x5], trecho?, fonte? }] }
// e as questões reais de provas anteriores de dados/reais-*.js: [{ ficha, origem, tipo, enunciado, alts, trecho?, fonte? }].
// Em `alts` a primeira é a certa.
(function (raiz) {
  const versao = (f, n, id, inedita) => ({
    id, tipo: n.tipo, enunciado: n.enunciado, alternativas: n.alts.map((a) => a[0]), correta: 0,
    porques: n.alts.map((a) => a[1]), trecho: n.trecho || f.versoes[0].trecho, fonte: n.fonte || f.versoes[0].fonte, inedita,
    ...(inedita ? {} : { origem: n.origem }),
    ...(n.texto ? { texto: n.texto } : {}),
  });

  function juntar(fichas, mais, reais = []) {
    const sobra = Object.keys(mais).filter((id) => !fichas.some((f) => f.id === id));
    if (sobra.length) throw new Error(`versões novas para ficha inexistente: ${sobra.join(', ')}`);
    const semFicha = reais.filter((r) => !fichas.some((f) => f.id === r.ficha)).map((r) => r.ficha);
    if (semFicha.length) throw new Error(`questão real para ficha inexistente: ${semFicha.join(', ')}`);
    if (reais.some((r) => !r.origem)) throw new Error('questão real sem origem');
    return fichas.map((f) => {
      const novas = (mais[f.id] || []).map((n, i) => versao(f, n, `${f.id}-n${i + 1}`, true));
      const daProva = reais.filter((r) => r.ficha === f.id).map((r, i) => versao(f, r, `${f.id}-r${i + 1}`, false));
      return novas.length || daProva.length ? { ...f, versoes: f.versoes.concat(novas, daProva) } : f;
    });
  }
  // Ficha que serve a outra prova (dados/reuso-423.js): { tema: { item: [ids] } }. A cópia tem o mesmo id,
  // então o domínio conta nas duas provas.
  function reusar(fichas, mapa) {
    const copias = Object.entries(mapa).flatMap(([tema, itens]) => Object.entries(itens).flatMap(([item, ids]) => ids.map((id) => {
      const f = fichas.find((x) => x.id === id);
      if (!f) throw new Error(`reaproveitamento de ficha inexistente: ${id}`);
      return { ...f, tema, item: Number(item) };
    })));
    return fichas.concat(copias);
  }
  if (typeof module !== 'undefined') module.exports = { juntar, reusar };
  else raiz.FICHAS = reusar(juntar(raiz.FICHAS, raiz.MAIS || {}, raiz.REAIS || []), raiz.REUSO || {});
})(this);
