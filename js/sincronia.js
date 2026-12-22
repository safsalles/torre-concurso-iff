// Sincronização automática entre aparelhos: cada pessoa tem uma chave pessoal, e o save fica no Supabase
// (funções ler_save e gravar_save de nuvem/supabase.sql). Sem a chave, ninguém lê o save de ninguém.
(function (raiz) {
  const Levar = typeof module !== 'undefined' && module.exports ? require('./levar.js') : raiz.Levar;
  const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // sem I, O, 0 e 1, que se confundem

  function novaChave() {
    const n = new Uint8Array(20);
    crypto.getRandomValues(n);
    const s = Array.from(n, (x) => LETRAS[x % 32]).join('');
    return s.match(/.{5}/g).join('-');
  }

  // Aceita a chave digitada de qualquer jeito (minúscula, sem traço, com espaço); null se não for uma chave.
  function limparChave(texto) {
    const s = String(texto || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (s.length !== 20 || [...s].some((c) => !LETRAS.includes(c))) return null;
    return s.match(/.{5}/g).join('-');
  }

  // O banco (jsonb) guarda as chaves em outra ordem: compara ignorando a ordem.
  const canon = (v) => (Array.isArray(v) ? v.map(canon) : v && typeof v === 'object'
    ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canon(v[k])])) : v);
  const igual = (a, b) => JSON.stringify(canon(a)) === JSON.stringify(canon(b));

  async function rpc(cfg, nome, corpo, buscar) {
    const r = await buscar(`${cfg.url}/rest/v1/rpc/${nome}`, {
      method: 'POST',
      headers: { apikey: cfg.chaveApi, 'Content-Type': 'application/json' },
      body: JSON.stringify(corpo),
    });
    if (!r.ok) throw new Error('A nuvem respondeu ' + r.status);
    return r.json();
  }

  // Puxa o save da nuvem, junta com o deste aparelho e grava o resultado se mudou.
  async function sincronizar(local, chave, cfg, buscar = raiz.fetch) {
    for (let tentativa = 0; tentativa < 4; tentativa++) {
      const linhas = await rpc(cfg, 'ler_save', { p_chave: chave }, buscar);
      const remoto = linhas?.[0] || null;
      const junto = Levar.mesclar(local, remoto ? remoto.dados : {});
      if (remoto && igual(junto, remoto.dados)) return { progresso: junto, gravou: false };
      const versao = await rpc(cfg, 'gravar_save', { p_chave: chave, p_dados: junto, p_versao: remoto ? remoto.versao : 0 }, buscar);
      if (versao !== null) return { progresso: junto, gravou: true };
      local = junto; // outro aparelho gravou no meio: puxa de novo e junta
    }
    throw new Error('Muitos aparelhos gravando ao mesmo tempo; tento de novo daqui a pouco.');
  }

  const Sincronia = { novaChave, limparChave, sincronizar, igual };
  if (typeof module !== 'undefined' && module.exports) module.exports = Sincronia;
  else raiz.Sincronia = Sincronia;
})(typeof window !== 'undefined' ? window : globalThis);
