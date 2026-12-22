// Acrescenta às fichas as versões novas de dados/mais-*.js: { idDaFicha: [{ tipo, enunciado, alts: [[texto, porquê] x5], trecho?, fonte? }] }.
// Em `alts` a primeira é a certa.
(function (raiz) {
  function juntar(fichas, mais) {
    const sobra = Object.keys(mais).filter((id) => !fichas.some((f) => f.id === id));
    if (sobra.length) throw new Error(`versões novas para ficha inexistente: ${sobra.join(', ')}`);
    return fichas.map((f) => !mais[f.id] ? f : {
      ...f,
      versoes: f.versoes.concat(mais[f.id].map((n, i) => ({
        id: `${f.id}-n${i + 1}`, tipo: n.tipo, enunciado: n.enunciado, alternativas: n.alts.map((a) => a[0]), correta: 0,
        porques: n.alts.map((a) => a[1]), trecho: n.trecho || f.versoes[0].trecho, fonte: n.fonte || f.versoes[0].fonte, inedita: true,
      }))),
    });
  }
  if (typeof module !== 'undefined') module.exports = { juntar };
  else raiz.FICHAS = juntar(raiz.FICHAS, raiz.MAIS || {});
})(this);
