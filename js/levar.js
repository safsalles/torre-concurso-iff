// Levar o progresso de um aparelho para outro: um código para colar e a junção de dois saves.
(function (raiz) {
  const PREFIXO = 'TORRE1:';

  // Leitura mais avançada: revisada vence, depois caixa mais alta, depois revisão mais distante. Empate: fica a local.
  const nivelLeitura = (l) => [l.revisado ? 1 : 0, l.caixa || 0, l.proxima || ''];
  function melhorLeitura(a, b) {
    if (!a) return b;
    if (!b) return a;
    const x = nivelLeitura(a), y = nivelLeitura(b);
    for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return y[i] > x[i] ? b : a;
    return a;
  }

  const unir = (a = [], b = []) => [...a, ...b.filter((x) => !a.includes(x))];

  // `local` é o save deste aparelho; `trazido` veio do código. Juntar de novo o mesmo código não muda nada.
  function mesclar(local, trazido) {
    const a = local || {}, b = trazido || {};
    const assuntos = { ...(b.assuntos || {}), ...(a.assuntos || {}) };
    for (const [id, y] of Object.entries(b.assuntos || {})) {
      const x = a.assuntos?.[id];
      if (x) assuntos[id] = { ...x, versoes: unir(x.versoes, y.versoes), tent: Math.max(x.tent || 0, y.tent || 0), ok: Math.max(x.ok || 0, y.ok || 0) };
    }
    const leitura = {};
    for (const id of new Set([...Object.keys(a.leitura || {}), ...Object.keys(b.leitura || {})])) leitura[id] = melhorLeitura(a.leitura?.[id], b.leitura?.[id]);
    const recordes = [...(a.recordes || []), ...(b.recordes || []).filter((r) => !(a.recordes || []).some((s) => s.id === r.id))]
      .sort((r, s) => s.pontos - r.pontos).slice(0, 5);
    const da = a.dias, db = b.dias;
    const dias = !da ? db : !db ? da : da.ultimo === db.ultimo ? { ...da, seguidos: Math.max(da.seguidos, db.seguidos) } : (db.ultimo > da.ultimo ? db : da);
    const junto = {
      ...b, ...a,
      vistas: { ...(b.vistas || {}), ...(a.vistas || {}) },
      contestadas: unir(a.contestadas, b.contestadas),
      zeradas: { ...(b.zeradas || {}), ...(a.zeradas || {}) },
      pontos: Math.max(a.pontos || 0, b.pontos || 0),
      assuntos, leitura, recordes,
    };
    if (dias) junto.dias = dias;
    // Boneco e prova: vale a troca mais recente; aparelho sem boneco recebe o do outro.
    if ((!a.boneco && b.boneco) || (b.bonecoEm || 0) > (a.bonecoEm || 0)) {
      junto.boneco = b.boneco; junto.prova = b.prova;
      if (b.bonecoEm) junto.bonecoEm = b.bonecoEm;
    }
    return junto;
  }

  const paraBase64 = (bytes) => {
    let s = '';
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };
  const deBase64 = (t) => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
  const passar = async (bytes, fluxo) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(fluxo)).arrayBuffer());

  async function codificar(progresso) {
    const bytes = new TextEncoder().encode(JSON.stringify(progresso));
    return PREFIXO + paraBase64(await passar(bytes, new CompressionStream('gzip')));
  }

  async function decodificar(texto) {
    const limpo = String(texto || '').replace(/\s+/g, '');
    const erro = () => new Error('Esse código não funcionou: confira se copiou ele inteiro, do começo ("TORRE1:") ao fim.');
    if (!limpo.startsWith(PREFIXO)) throw erro();
    try {
      const bytes = await passar(deBase64(limpo.slice(PREFIXO.length)), new DecompressionStream('gzip'));
      const d = JSON.parse(new TextDecoder().decode(bytes));
      if (!d || typeof d !== 'object' || Array.isArray(d)) throw erro();
      return d;
    } catch {
      throw erro();
    }
  }

  const Levar = { mesclar, codificar, decodificar };
  if (typeof module !== 'undefined' && module.exports) module.exports = Levar;
  else raiz.Levar = Levar;
})(typeof window !== 'undefined' ? window : globalThis);
