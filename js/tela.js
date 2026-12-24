(function () {
  const CHAVE = 'jogo-concurso-iff';
  const NOMES = { portugues: 'Português', legislacao: 'Legislação', esp402: 'Específicas 402', esp305: 'Específicas 305', edu: 'Conhecimentos educacionais', esp423: 'Engenharia de Produção', completa402: 'Prova completa 402', completa305: 'Prova completa 305', completa423: 'Prova completa 423' };
  const ROTULOS = { facil: 'Fácil', normal: 'Normal', dificil: 'Difícil' };
  const { MODOS } = Motor;
  const fichas = window.FICHAS || [];
  let guardado = null, semSalvar = false;
  try { guardado = localStorage.getItem(CHAVE); } catch { semSalvar = true; }
  let { progresso, partida, aviso } = Salvar.carregar(guardado, fichas);
  if (semSalvar) aviso = 'Este navegador não deixa salvar: o progresso se perde ao fechar.';
  let relogio;

  let nuvem = null;
  const salvarLocal = () => {
    const texto = Salvar.serializar(progresso, partida), quando = Date.now();
    if (!semSalvar) try { localStorage.setItem(CHAVE, texto); localStorage.setItem(CHAVE + '-quando', quando); } catch { /* sem espaço: segue sem salvar */ }
    nuvem?.gravar(texto, quando);
  };
  const salvar = () => { salvarLocal(); agendarSinc(); };

  // ---------- Sincronização automática entre aparelhos (Supabase, js/sincronia.js) ----------
  const CFG_SINC = window.SINCRONIA?.url && window.SINCRONIA?.chaveApi ? window.SINCRONIA : null;
  let chaveSinc = null;
  try { chaveSinc = CFG_SINC && localStorage.getItem(CHAVE + '-sinc'); } catch { /* sem localStorage: sem sincronizar */ }
  const sinc = { estado: '', quando: null };
  let esperaSinc = null, rodando = false, denovo = false;
  const naTorre = () => !!document.querySelector('#tela .ceu');
  const hora = (d) => d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const textoSinc = () => ({
    indo: 'Sincronizando com seus aparelhos…',
    ok: sinc.quando && `Sincronizado com seus aparelhos às ${hora(sinc.quando)}.`,
    erro: 'Sem conexão com a nuvem: o progresso fica salvo aqui e sincroniza quando a internet voltar.',
  })[sinc.estado] || '';
  const mostrarSinc = () => { const e = document.getElementById('sinc'); if (e) e.textContent = textoSinc(); };
  function agendarSinc() {
    if (!chaveSinc) return;
    clearTimeout(esperaSinc);
    esperaSinc = setTimeout(sincronizar, 4000);
  }
  // Devolve true quando chegou coisa nova de outro aparelho.
  async function sincronizar() {
    if (!CFG_SINC || !chaveSinc || !window.Sincronia) return false;
    if (rodando) { denovo = true; return false; }
    rodando = true; sinc.estado = 'indo'; mostrarSinc();
    let mudou = false;
    try {
      for (let i = 0; i < 3; i++) {
        denovo = false;
        const r = await Sincronia.sincronizar(progresso, chaveSinc, CFG_SINC);
        // Junta com o progresso atual: o que foi respondido durante a sincronização não se perde.
        const junto = Levar.mesclar(progresso, r.progresso);
        if (!Sincronia.igual(junto, progresso)) { progresso = junto; mudou = true; salvarLocal(); }
        if (!denovo) break;
      }
      sinc.estado = 'ok'; sinc.quando = new Date();
    } catch (e) { console.warn('sincronização:', e); sinc.estado = 'erro'; }
    rodando = false; mostrarSinc();
    return mudou;
  }
  document.addEventListener('visibilitychange', async () => {
    if (!chaveSinc) return;
    if (document.visibilityState === 'hidden') { clearTimeout(esperaSinc); sincronizar(); }
    else if (await sincronizar() && naTorre()) inicio();
  });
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
  const TAE = new Date(2027, 3, 4), PROFESSOR = new Date(2027, 2, 14);
  const ANDARES = [['portugues', 'Português'], ['legislacao', 'Legislação'], ['esp402', 'Gestão 402'], ['esp305', 'Técnico 305'], ['edu', 'Educacionais'], ['esp423', 'Produção 423']];
  const tempoTxt = (seg) => `${Math.floor(seg / 60)} min${seg % 60 ? ' ' + (seg % 60) + ' s' : ''}`;
  let escolha = null;
  // A prova de cada pessoa: define os andares da torre, as matérias, o mapa e a bíblia.
  const PROVAS = {
    ambas: { nome: '402 e 305 (as duas)', temas: ['portugues', 'legislacao', 'esp402', 'esp305'], completa: 'completa402', completas: ['completa402', 'completa305'], datas: [TAE] },
    402: { nome: 'Só a 402 (nível superior)', temas: ['portugues', 'legislacao', 'esp402'], completa: 'completa402', completas: ['completa402'], datas: [TAE] },
    305: { nome: 'Só a 305 (nível médio)', temas: ['portugues', 'legislacao', 'esp305'], completa: 'completa305', completas: ['completa305'], datas: [TAE] },
    423: { nome: 'Professor 423 (Eng. de Produção)', temas: ['portugues', 'legislacao', 'edu', 'esp423'], completa: 'completa423', completas: ['completa423'], datas: [PROFESSOR] },
    todas: { nome: 'Todas: 402, 305 e 423', temas: ['portugues', 'legislacao', 'esp402', 'esp305', 'edu', 'esp423'], completa: 'completa423', completas: ['completa423', 'completa402', 'completa305'], datas: [PROFESSOR, TAE] },
  };
  const perfil = () => PROVAS[progresso.prova] || PROVAS.ambas;
  const modalidadesPerfil = () => Object.keys(NOMES).filter((m) => perfil().temas.includes(m) || perfil().completas.includes(m));
  // A próxima prova do perfil (a de professor vem antes).
  const proximaProva = () => perfil().datas.find((d) => d >= new Date(new Date().toDateString())) || perfil().datas.at(-1);
  const dataCurta = (d) => d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
  // Bíblia só com as leituras da prova escolhida: alguma ficha da leitura cai num tema do perfil.
  const BIBP = () => Object.fromEntries(Object.entries(BIB()).filter(([, b]) => b.fichas.some((id) => fichas.some((f) => f.id === id && perfil().temas.includes(f.tema)))));

  function inicio() {
    if (!progresso.boneco) return personalizar(true);
    const andares = ANDARES.filter(([tema]) => perfil().temas.includes(tema)).map(([tema, nome]) => ({ tema, nome,
      itens: fichas.filter((f) => f.tema === tema).map((f) => ({ id: f.id, estado: estadoFicha(f.id) })) }));
    const k = Torre.andarAtual(andares);
    if (!escolha || !modalidadesPerfil().includes(escolha.modalidade)) escolha = { modalidade: andares[k]?.tema || perfil().completa, modo: escolha?.modo || 'normal' };
    const altura = Boneco.subida(andares);
    const lugar = `Você subiu ${Math.round(altura * 100)}% da torre. ` + (k < andares.length ? `Andar a dominar agora: ${andares[k].nome}.` : 'Chegou à sala da prova: hora do simulado completo.');
    const pontos = progresso.pontos || 0;
    const titulo = Pontos.titulo(pontos);
    const faltam = Math.max(0, Math.ceil((proximaProva() - new Date()) / 864e5));
    const vencidas = Leitura.hoje(BIBP(), progresso, hoje()).revisar.length;
    const fraco0 = Pontos.pontoFraco(fichas, progresso);
    const fraco = fraco0 && perfil().temas.includes(fraco0.tema) ? fraco0 : null;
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
      tagsMat.replaceChildren(...modalidadesPerfil().map((v) => [v, NOMES[v]]).map(([v, t]) => tag(t, v === escolha.modalidade, () => { escolha.modalidade = v; desenharEscolha(); })));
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
      botao('Customizar boneco e prova', () => personalizar(false)),
      botao('Sincronizar celular e PC', levar),
    ].filter(Boolean);
    itens[0].classList.add('primeiro');
    const hud = (rotulo, valor) => el('span', {}, rotulo, el('b', { textContent: valor }));

    const cv = el('canvas', { role: 'img', ariaLabel: `Torre do concurso. ${lugar} Toque numa janela para abrir o assunto.` });
    const ceu = el('div', { className: 'ceu' }, cv);
    mostrar(ceu, el('div', { className: 'painel' },
      el('h1', {}, 'Torre do', el('br'), 'concurso IFF'),
      el('p', { textContent: lugar }),
      aviso && el('p', { className: 'fraco', textContent: aviso }),
      chaveSinc && el('p', { className: 'fraco', id: 'sinc', textContent: textoSinc() }),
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
    let agora = altura;
    const pintar = (a = agora, soCena = false) => {
      // Os nomes dos andares precisam de espaço à esquerda: se faltar, o céu cresce e a torre encolhe.
      const cw = ceu.clientWidth, ch = Math.max(1, ceu.clientHeight);
      const base = Torre.planta(andares), fonte = Math.min(16, Math.max(11, innerWidth * 0.013));
      const livre = cw - 2 * (fonte * 8.5 + 14);
      const extra = livre > 0 ? Math.max(0, base.tw * ch / livre - base.H) : 0;
      const H = base.H + Math.round(extra);
      W = Math.max(110, Math.round(H * cw / ch));
      p = Torre.desenhar(cv, andares, W, { boneco: progresso.boneco, altura: a, extra });
      if (soCena) return;
      ceu.querySelectorAll('.rotulo').forEach((x) => x.remove());
      const rotulos = [...p.pisos.map((q, i) => [q.y + q.h / 2, andares[i].nome, i === k]), [p.topo.y + p.topo.h / 2, `Prova ${dataCurta(proximaProva())}`, k === andares.length]];
      for (const [y, nome, aqui] of rotulos) ceu.append(el('span', { className: aqui ? 'rotulo aqui' : 'rotulo', textContent: nome,
        style: `right:${(100 - (p.tx - 4) / W * 100).toFixed(2)}%;top:${(y / p.H * 100).toFixed(2)}%` }));
    };
    cv.onclick = (ev) => {
      const r = cv.getBoundingClientRect();
      const gx = (ev.clientX - r.left) / r.width * W, gy = (ev.clientY - r.top) / r.height * p.H;
      // Tocar no próprio boneco abre o editor.
      const f = Torre.pes(p, agora);
      if (gx >= f.x - 1 && gx < f.x + Boneco.L + 1 && gy >= f.y - Boneco.A && gy < f.y + 1) return personalizar(false);
      const t = Torre.tocar(p, gx, gy);
      if (!t) return;
      if (t.id) return abrirAssunto(t.id);
      escolha.modalidade = t.andar < andares.length ? andares[t.andar].tema : perfil().completa;
      desenharEscolha();
      subir.focus();
    };
    // Subida animada desde a altura da última visita.
    const vista = Math.min(progresso.alturaVista ?? 0, altura);
    const calmo = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (altura - vista > 0.001 && !calmo) {
      agora = vista;
      pintar(vista);
      const t0 = performance.now(), dur = 1500;
      const passo = (t) => {
        if (!cv.isConnected) return;
        const f = Math.min(1, (t - t0) / dur);
        agora = vista + (altura - vista) * (1 - (1 - f) ** 3);
        pintar(agora, true);
        if (f < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    } else pintar();
    if (progresso.alturaVista !== altura) { progresso = { ...progresso, alturaVista: altura }; salvar(); }
    window.onresize = () => pintar();
  }

  // ---------- Levar o progresso entre aparelhos ----------
  function blocoSinc() {
    const status = el('p', { role: 'status' });
    if (chaveSinc) {
      return [
        el('h2', { textContent: 'Sincronização ligada neste aparelho' }),
        el('p', { className: 'fraco', id: 'sinc', textContent: textoSinc() }),
        el('p', { textContent: 'Para ligar em outro aparelho: abra o jogo nele, venha nesta tela e cole esta chave em "Já criei a chave em outro aparelho". Guarde a chave: quem tiver ela vê e muda o seu progresso.' }),
        el('p', { className: 'chave', textContent: chaveSinc }),
        el('p', { className: 'passos' },
          botao('Copiar a chave', async () => {
            try { await navigator.clipboard.writeText(chaveSinc); status.textContent = 'Chave copiada.'; } catch { status.textContent = 'Copie a chave à mão: ' + chaveSinc; }
          }, { className: 'principal' }),
          navigator.share && botao('Enviar…', () => navigator.share({ text: chaveSinc }).catch(() => {})),
          botao('Sincronizar agora', async () => { await sincronizar(); status.textContent = ''; })),
        status,
        el('details', {}, el('summary', { textContent: 'Desligar neste aparelho' }),
          el('p', { textContent: 'O progresso continua aqui e na nuvem; este aparelho só para de sincronizar.' }),
          el('p', {}, botao('Desligar', () => {
            try { localStorage.removeItem(CHAVE + '-sinc'); } catch { /* nada a apagar */ }
            chaveSinc = null; sinc.estado = ''; levar();
          }))),
      ];
    }
    const campo = el('input', { className: 'campo', placeholder: 'XXXXX-XXXXX-XXXXX-XXXXX', ariaLabel: 'Sua chave pessoal', autocapitalize: 'characters', autocomplete: 'off', spellcheck: false });
    const ligarCom = async (chave) => {
      status.textContent = 'Sincronizando…';
      chaveSinc = chave;
      await sincronizar();
      if (sinc.estado !== 'ok') {
        chaveSinc = null; sinc.estado = '';
        status.textContent = 'Não consegui falar com a nuvem. Confira a internet e tente de novo.';
        return;
      }
      try { localStorage.setItem(CHAVE + '-sinc', chave); } catch { /* segue só nesta visita */ }
      levar();
    };
    return [
      el('h2', { textContent: 'Sincronização automática' }),
      el('p', { textContent: 'Ligue uma vez em cada aparelho e pronto: o progresso fica igual no celular e no PC, sozinho. Cada pessoa tem a própria chave.' }),
      el('span', { className: 'rotulo', textContent: 'Primeiro aparelho' }),
      el('p', {}, botao('Criar minha chave', () => ligarCom(Sincronia.novaChave()), { className: 'principal' })),
      el('span', { className: 'rotulo', textContent: 'Já criei a chave em outro aparelho' }),
      campo,
      el('p', {}, botao('Ligar com esta chave', () => {
        const c = Sincronia.limparChave(campo.value);
        if (!c) { status.textContent = 'Essa chave não está completa: são 4 grupos de 5 letras e números.'; return; }
        ligarCom(c);
      })),
      status,
    ];
  }

  function levar() {
    const saida = el('textarea', { className: 'codigo', readOnly: true, rows: 4, hidden: true, ariaLabel: 'Código do progresso deste aparelho' });
    const acoes = el('p', { className: 'passos' });
    const avisoSaida = el('p', { className: 'fraco', role: 'status' });
    const gerar = botao('Gerar o código deste aparelho', async () => {
      saida.value = await Levar.codificar(progresso);
      saida.hidden = false;
      const copiar = async () => {
        try { await navigator.clipboard.writeText(saida.value); avisoSaida.textContent = 'Copiado. Mande para você mesmo (WhatsApp, e-mail) e cole no outro aparelho.'; }
        catch { saida.focus(); saida.select(); avisoSaida.textContent = 'Selecionei o código: copie com Ctrl+C, ou segure o dedo e escolha Copiar.'; }
      };
      acoes.replaceChildren(...[botao('Copiar', copiar, { className: 'principal' }),
        navigator.share && botao('Enviar…', () => navigator.share({ text: saida.value }).catch(() => {}))].filter(Boolean));
    }, { className: 'principal' });
    const entrada = el('textarea', { className: 'codigo', rows: 4, placeholder: 'Cole aqui o código que começa com TORRE1:', ariaLabel: 'Código trazido do outro aparelho' });
    const resultado = el('p', { role: 'status' });
    const juntar = botao('Juntar com este aparelho', async () => {
      try {
        const trazido = await Levar.decodificar(entrada.value);
        const antes = Object.keys(progresso.leitura || {}).length;
        progresso = Levar.mesclar(progresso, trazido);
        salvar();
        entrada.value = '';
        resultado.textContent = `Pronto, juntei os dois. Leituras feitas neste aparelho: ${antes} antes, ${Object.keys(progresso.leitura || {}).length} agora. Pontos: ${progresso.pontos || 0}.`;
      } catch (e) { resultado.textContent = e.message; }
    }, { className: 'principal' });
    const porCodigo = [
      el('p', { textContent: 'Sem sincronização, cada aparelho guarda o próprio save. Para juntar: gere o código num aparelho, mande para você mesmo e cole no outro. O jogo fica com o melhor dos dois lados, sem perder nada.' }),
      el('h3', { textContent: '1. Levar deste aparelho' }), el('p', {}, gerar), saida, acoes, avisoSaida,
      el('h3', { textContent: '2. Trazer de outro aparelho' }), entrada, el('p', {}, juntar), resultado,
    ];
    mostrar(
      abas('jogar'),
      el('h1', { textContent: 'Sincronizar celular e PC' }),
      ...(CFG_SINC ? [...blocoSinc(), el('details', { className: 'caixa' }, el('summary', { textContent: 'Sem internet? Levar por código' }), ...porCodigo)] : porCodigo),
      el('p', {}, botao('Voltar à torre', inicio)),
    );
    scrollTo(0, 0);
  }

  // ---------- Montar o boneco e escolher a prova ----------
  function personalizar(primeira) {
    let cfg = Boneco.normalizar(progresso.boneco);
    let prova = PROVAS[progresso.prova] ? progresso.prova : (primeira ? null : 'ambas');
    const E = 10;
    const previa = el('canvas', { width: (Boneco.L + 2) * E, height: (Boneco.A + 1) * E, className: 'previa', role: 'img', ariaLabel: 'Seu boneco' });
    const grupos = el('div');
    const falta = el('p', { className: 'fraco' });
    const pronto = botao(primeira ? 'Começar a subir' : 'Salvar', () => {
      progresso = { ...progresso, boneco: cfg, prova, bonecoEm: Date.now() };
      salvar();
      inicio();
    }, { className: 'principal' });
    const rot = (t) => el('span', { className: 'rotulo', textContent: t });
    const desenhar = () => {
      const ctx = previa.getContext('2d');
      ctx.clearRect(0, 0, previa.width, previa.height);
      Boneco.desenhar(ctx, E, Math.floor(E / 2), cfg, E);
      const muda = (campo, v) => () => { cfg = { ...cfg, [campo]: v }; desenhar(); };
      const tags = (lista, campo) => el('div', { className: 'tags' }, ...Object.entries(lista).map(([v, t]) =>
        botao(t, muda(campo, v), { className: cfg[campo] === v ? 'tag on' : 'tag', ariaPressed: String(cfg[campo] === v) })));
      const cores = (lista, campo, nome) => el('div', { className: 'cores' }, ...lista.map((item, i) => {
        const [rotulo, hex] = Array.isArray(item) ? item : [`${nome} ${i + 1}`, item];
        return botao('', muda(campo, i), { className: cfg[campo] === i ? 'cor on' : 'cor', title: rotulo, ariaLabel: rotulo, ariaPressed: String(cfg[campo] === i), style: `background:${hex}` });
      }));
      const clube = Boneco.CLUBES.includes(cfg.roupa);
      grupos.replaceChildren(...[
        rot('Corpo'), tags(Boneco.CORPOS, 'corpo'),
        rot('Pele'), cores(Boneco.PELES, 'pele', 'Tom de pele'),
        rot('Cabelo'), tags(Boneco.CABELOS, 'cabelo'),
        cfg.cabelo !== 'careca' && rot('Cor do cabelo'), cfg.cabelo !== 'careca' && cores(Boneco.CORES_CABELO, 'corCabelo'),
        rot('Roupa'), tags(Boneco.ROUPAS, 'roupa'),
        !clube && rot('Cor da camisa'), !clube && cores(Boneco.CAMISAS, 'camisa'),
        !clube && rot('Cor da calça'), !clube && cores(Boneco.CALCAS, 'calca'),
        rot('Sua prova'),
        el('div', { className: 'tags' }, ...Object.entries(PROVAS).map(([v, x]) =>
          botao(x.nome, () => { prova = v; desenhar(); }, { className: prova === v ? 'tag on' : 'tag', ariaPressed: String(prova === v) }))),
      ].filter(Boolean));
      pronto.disabled = !prova;
      falta.textContent = prova ? '' : 'Escolha a sua prova para começar.';
    };
    mostrar(
      !primeira && abas('jogar'),
      el('div', { className: 'editor' },
        el('div', { className: 'palco' }, previa),
        el('div', {},
          el('h1', { textContent: primeira ? 'Monte seu boneco' : 'Seu boneco e sua prova' }),
          el('p', { textContent: primeira ? 'Antes de subir a torre, monte o boneco que vai subir por você e diga qual prova vai fazer. Dá para mudar depois, no menu.' : 'Tudo combina com tudo: qualquer roupa com qualquer corpo, pele e cabelo.' }),
          grupos, falta,
          el('p', { className: 'passos' }, pronto, !primeira && botao('Cancelar', inicio)),
          primeira && el('p', {}, botao('Já jogo em outro aparelho: trazer meu progresso', levar)))));
    desenhar();
    scrollTo(0, 0);
  }

  const nomePartida = () => NOMES[partida.modalidade] || 'Assunto: ' + (fichas.find((f) => f.id === partida.fichaIds?.[0])?.assunto || '');
  const emCurso = () => partida && ['jogando', 'corrigindo'].includes(partida.estado);

  function iniciar(modalidade, modo) {
    ({ partida, progresso } = Motor.criarPartida({ fichas, edital: EDITAL, modalidade, modo, progresso }));
    salvar();
    jogo();
  }

  const hoje = () => new Date().toLocaleDateString('sv-SE');
  const TEMAS = { portugues: ['Português'], legislacao: ['Legislação'], esp402: ['Gestão (402)'], esp305: ['Técnico (305)'], edu: ['Educacionais (423)'], esp423: ['Eng. de Produção (423)'] };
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
      el('p', { className: 'fraco', textContent: v.origem ? `Questão real · ${v.origem}` : 'Questão inédita · criada para o jogo, no estilo da AOCP' }),
      v.texto && textoBase(v.texto),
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

  // Texto-base das questões reais de interpretação: aberto, com rolagem própria.
  function textoBase(t) {
    return el('details', { className: 'texto-base', open: true },
      el('summary', { textContent: t.titulo ? `Texto: ${t.titulo}` : 'Texto da questão' }),
      ...t.corpo.split(/\n\s*\n/).map((p) => el('p', { textContent: p })),
      el('p', { className: 'fraco', textContent: t.fonte }));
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
      abrir('Ver a regra', el('p', { textContent: v.trecho }), el('p', { className: 'fraco', textContent: v.fonte })),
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
    const h = Leitura.hoje(BIBP(), progresso, dia);
    const nome = (id) => BIB()[id].titulo;
    const item = (id, rotulo) => botao(`${rotulo}: ${nome(id)}`, () => abrirAssunto(BIB()[id].fichas[0]), { className: 'indice' });
    const porTema = Object.entries(TEMAS).filter(([tema]) => perfil().temas.includes(tema)).map(([tema, [nomeTema]]) => {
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
    const escritas = Object.keys(BIBP());
    mostrar(
      abas('biblia'),
      el('h1', { textContent: 'Bíblia' }),
      el('p', { className: 'fraco', textContent: `${escritas.length} assunto(s) escrito(s). Cada leitura termina numa checagem: o assunto só conta como lido se você acertar 4 de 5.` }),
      ...Object.entries(TEMAS).filter(([tema]) => perfil().temas.includes(tema)).map(([tema, [nomeTema]]) => {
        // Leitura de ficha reaproveitada (dados/reuso-423.js) entra no primeiro tema dela que está na prova escolhida.
        const temaNaProva = (id) => fichas.filter((f) => BIB()[id].fichas.includes(f.id)).map((f) => f.tema).find((t) => perfil().temas.includes(t));
        const lista = escritas.filter((id) => temaNaProva(id) === tema);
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
    for (const [nome, arq] of [['Levar', 'levar'], ['Sincronia', 'sincronia'], ['Boneco', 'boneco'], ['Torre', 'torre']]) if (!window[nome]) await new Promise((ok) => document.head.append(el('script', { src: `js/${arq}.js?v=` + Date.now(), onload: ok, onerror: ok })));
    if (!window.claude?.use) return comecar();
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
    comecar();
  }

  async function comecar() {
    if (chaveSinc) {
      aviso = '';
      mostrar(el('p', { textContent: 'Sincronizando seu progresso…' }));
      await Promise.race([sincronizar(), new Promise((ok) => setTimeout(ok, 6000))]);
    } else if (CFG_SINC && !semSalvar && !window.claude?.use) {
      aviso = 'Seu progresso fica salvo neste navegador. Para jogar no celular e no PC, use "Sincronizar celular e PC".';
    }
    inicio();
  }
  ligar();
})();
