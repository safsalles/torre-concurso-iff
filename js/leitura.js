// Bíblia e estudo por assunto: leitura, revisão espaçada e estado de cada assunto, sem tela.
(function (raiz) {
  const INTERVALOS = [1, 3, 7, 15, 30, 60];
  const DOMINADO = 3;
  const NOVOS_POR_DIA = 2;

  const somar = (dia, n) => new Date(Date.parse(dia) + n * 86400000).toISOString().slice(0, 10);

  function contarDia(progresso, dia) {
    const d = progresso.dias || { ultimo: null, seguidos: 0 };
    if (d.ultimo === dia) return d;
    return { ultimo: dia, seguidos: d.ultimo === somar(dia, -1) ? d.seguidos + 1 : 1 };
  }

  // Checagem do fim da leitura ou da revisão. Passa com no máximo um erro.
  function checar(progresso, id, acertos, total, dia) {
    const antes = progresso.leitura?.[id];
    const passou = acertos >= total - 1;
    let novo = antes, ganho = 0;
    if (!antes) {
      if (passou) { novo = { lido: dia, caixa: 0, proxima: somar(dia, INTERVALOS[0]), revisado: null }; ganho = 5 * acertos; }
    } else if (dia >= antes.proxima) {
      if (passou) {
        const caixa = Math.min(antes.caixa + 1, INTERVALOS.length - 1);
        const revisado = antes.revisado || (dia >= somar(antes.lido, 7) ? dia : null);
        novo = { ...antes, caixa, proxima: somar(dia, INTERVALOS[caixa]), revisado };
        ganho = 10;
      } else {
        novo = { ...antes, caixa: 0, proxima: somar(dia, INTERVALOS[0]) };
      }
    }
    if (novo === antes && !ganho) return { progresso, ganho: 0, passou };
    return {
      passou, ganho,
      progresso: {
        ...progresso,
        leitura: { ...progresso.leitura, [id]: novo },
        pontos: (progresso.pontos || 0) + ganho,
        dias: ganho ? contarDia(progresso, dia) : progresso.dias,
      },
    };
  }

  function estado(entrada, id, progresso) {
    const l = progresso.leitura?.[id];
    if (!l) return 'nao-lido';
    const a = entrada.fichas.map((f) => progresso.assuntos?.[f] || { versoes: [], tent: 0, ok: 0 });
    if (l.revisado && a.every((x) => x.versoes.length >= DOMINADO)) return 'dominado';
    const tent = a.reduce((s, x) => s + x.tent, 0), ok = a.reduce((s, x) => s + x.ok, 0);
    return tent >= 4 && ok / tent >= 0.6 ? 'praticado' : 'lido';
  }

  function errouNoJogo(progresso, biblia, fichaId, dia) {
    const id = Object.keys(biblia).find((k) => biblia[k].fichas.includes(fichaId));
    const l = id && progresso.leitura?.[id];
    if (!l || l.proxima <= dia) return progresso;
    return { ...progresso, leitura: { ...progresso.leitura, [id]: { ...l, proxima: dia } } };
  }

  function hoje(biblia, progresso, dia) {
    const leitura = progresso.leitura || {};
    const ids = Object.keys(biblia);
    const revisar = ids.filter((k) => leitura[k] && leitura[k].proxima <= dia)
      .sort((a, b) => leitura[a].proxima.localeCompare(leitura[b].proxima)).slice(0, 5);
    const lidosHoje = ids.filter((k) => leitura[k]?.lido === dia).length;
    const novos = ids.filter((k) => !leitura[k]).slice(0, Math.max(0, NOVOS_POR_DIA - lidosHoje));
    return { revisar, novos };
  }

  const api = { INTERVALOS, somar, checar, estado, errouNoJogo, hoje };
  if (typeof module !== 'undefined') module.exports = api;
  else raiz.Leitura = api;
})(this);
