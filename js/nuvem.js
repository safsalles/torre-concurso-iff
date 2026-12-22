// Progresso guardado na conta, só na página publicada. No arquivo local, abrir() devolve null.
(function (raiz) {
  async function ler(claude) {
    const db = await claude.use('db');
    if (!db) return null;
    const doc = db.doc('jogo/estado');
    const s = await doc.get();
    if (s.metadata?.fromCache) return null;
    let pendente = null, gravando = false;
    async function gravar(texto, quando) {
      pendente = { texto, quando };
      if (gravando) return;
      gravando = true;
      while (pendente) {
        const d = pendente;
        pendente = null;
        try { await doc.set(d); } catch (e) { console.warn('não gravou na conta:', e); }
      }
      gravando = false;
    }
    return { remoto: s.exists ? s.data() : null, gravar };
  }

  async function abrir(claude, espera = 10000) {
    if (!claude?.use) return null;
    let t;
    const limite = new Promise((r) => { t = setTimeout(r, espera, null); });
    try { return await Promise.race([ler(claude), limite]); } catch { return null; } finally { clearTimeout(t); }
  }

  if (typeof module !== 'undefined') module.exports = { abrir };
  else raiz.Nuvem = { abrir };
})(this);
