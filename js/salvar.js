(function (raiz) {
  const vazio = () => ({ vistas: {}, contestadas: [], zeradas: {} });
  const serializar = (progresso, partida) => JSON.stringify({ progresso, partida });

  function carregar(texto, fichas) {
    if (!texto) return { progresso: vazio(), partida: null, aviso: '' };
    let d;
    try { d = JSON.parse(texto); } catch { d = null; }
    if (!d?.progresso) return { progresso: vazio(), partida: null, aviso: 'O progresso salvo estava ilegível e foi descartado.' };
    const progresso = { ...vazio(), ...d.progresso };
    const existe = (q) => fichas.some((f) => f.id === q.fichaId && f.versoes.some((v) => v.id === q.versaoId));
    if (d.partida && !d.partida.questoes?.every(existe)) {
      return { progresso, partida: null, aviso: 'O banco de questões mudou e a partida em curso foi descartada.' };
    }
    return { progresso, partida: d.partida || null, aviso: '' };
  }

  const api = { carregar, serializar };
  if (typeof module !== 'undefined') module.exports = api;
  else raiz.Salvar = api;
})(this);
