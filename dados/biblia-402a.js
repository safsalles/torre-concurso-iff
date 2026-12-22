// Bíblia: entradas de leitura por assunto. Formato em .superpowers/revisao/guia-biblia.md (seção 9).
// Artigos conferidos no planalto.gov.br em 22/12/2026, salvo o marcado com [não conferido].
(function (raiz) {
  const L = (...linhas) => linhas.join('\n');
  const BIBLIA = {
    'ges-creditos-adicionais': {
      fichas: ['ges-creditos-adicionais', 'adm-creditos'],
      titulo: 'Créditos adicionais',
      edital: '402, item 12 (Orçamento e Finanças Públicas; Lei 4.320/64); 305, item 5 (noções de orçamento público). O Anexo III não diz "créditos adicionais" nesses dois cargos: o assunto entra pela Lei 4.320 (402) e por "noções de orçamento" (305). Base: Lei 4.320/1964, arts. 40 a 46; CF, arts. 62, 165, § 8º, e 167.',
      cargos: ['402', '305'],
      tipo: 'calculo',
      minutos: 9,
      conferido: 'planalto.gov.br em 2026-12-22',
      naProva: 'Reconhecer a espécie pelo caso; quem autoriza e quem abre; de onde vem o dinheiro; conta de excesso de arrecadação.',
      antes: [
        'Se a verba de um programa que já existe acabar em setembro, o que o governo faz?',
        'Uma enchente exige gasto imediato. Dá para esperar o Congresso votar?',
      ],
      ideia: 'O orçamento do ano é uma **lista de autorizações de gasto**; quando falta autorização (o item não existe ou ficou pequeno), abre-se um **crédito adicional**, de uma de três espécies, conforme a pergunta: **já tem verba? é urgente?**',
      esquema: L(
        'A despesa tem dotação na LOA?',
        '  ├─ Sim, mas ficou pequena ───────────────► SUPLEMENTAR  (lei autoriza + decreto abre + indicar recurso)',
        '  └─ Não tem dotação específica',
        '        ├─ Dá para esperar ────────────────► ESPECIAL     (lei específica + decreto + indicar recurso)',
        '        └─ Urgente e imprevista',
        '           (guerra, comoção, calamidade) ──► EXTRAORDINÁRIO (decreto e aviso imediato ao Legislativo;',
        '                                                              na União, medida provisória)'),
      termos: [
        ['LOA (lei orçamentária anual)', 'a lei que prevê as receitas e fixa as despesas do ano.'],
        ['Dotação', 'o valor que a LOA reserva para um gasto específico. É a "verba" do item.'],
        ['Crédito orçamentário x crédito adicional', 'o orçamentário é a autorização que já veio na LOA; o adicional é a que se acrescenta depois.'],
        ['Exercício financeiro', 'o ano do orçamento, de 1º de janeiro a 31 de dezembro (Lei 4.320, art. 34: coincide com o ano civil).'],
        ['Decreto e medida provisória', 'decreto é ato do chefe do Executivo (presidente, governador, prefeito); medida provisória é ato do presidente com força de lei, examinado depois pelo Congresso.'],
        ['Superávit financeiro', 'o que sobrou do ano anterior: ativo financeiro (dinheiro e direitos de curto prazo) menos passivo financeiro (contas a pagar de curto prazo).'],
        ['Excesso de arrecadação', 'quanto se arrecadou acima do previsto, somando mês a mês.'],
      ],
      secoes: [
        {
          id: 'especies', titulo: '1. O que é e as três espécies', artigos: 'arts. 40 e 41',
          texto: L(
            '"Não computada" = a despesa não está na LOA. "Insuficientemente dotada" = está, mas o valor não chega.',
            'Cuidado com os nomes: "especial" **não** quer dizer "de um setor só"; quer dizer "sem dotação". E não basta ser imprevista: o extraordinário exige **urgência** também.'),
          lei: [
            { ref: 'Art. 40', texto: 'São créditos adicionais as autorizações de despesas **não computadas** ou **insuficientemente dotadas** na Lei de Orçamento.' },
          ],
          quadro: {
            cab: ['Espécie', 'Para quê', 'Pista no enunciado'],
            linhas: [
              ['**Suplementar**', '**reforçar** dotação que existe', '"reforço", "insuficiente", "a verba não chega até dezembro"'],
              ['**Especial**', 'despesa **sem dotação específica**', '"despesa nova", "não prevista na LOA", "sem urgência"'],
              ['**Extraordinário**', 'despesa **urgente e imprevista**: guerra, comoção intestina (interna) ou calamidade pública', 'enchente, epidemia, desabamento'],
            ],
          },
          pare: {
            p: 'O IF tem dotação para bolsas, mas a procura cresceu e o dinheiro acaba em outubro. Qual crédito?',
            r: 'Suplementar: a dotação existe e só precisa de reforço.',
          },
        },
        {
          id: 'autoriza', titulo: '2. Quem autoriza e quem abre', artigos: 'arts. 42 e 44; CF, arts. 62, 165, § 8º, e 167',
          texto: L(
            'Dois atos diferentes: **autorizar** (dizer que pode) e **abrir** (criar o crédito de fato).',
            '- A LOA pode trazer autorização para **suplementar** (CF, art. 165, § 8º). Para o especial, não.',
            '- A CF proíbe abrir suplementar ou especial **sem prévia autorização legislativa e sem indicar os recursos** (art. 167, V).',
            '- Na União, medida provisória não pode tratar de orçamento nem de créditos adicionais, **exceto** o extraordinário (CF, art. 62, § 1º, I, "d", e art. 167, § 3º).',
            '- **Remanejar** dinheiro de um programa ou órgão para outro também exige autorização legislativa (CF, art. 167, VI). Remanejamento não é espécie de crédito adicional.'),
          quadro: {
            cab: ['', 'Suplementar', 'Especial', 'Extraordinário'],
            linhas: [
              ['Autoriza', 'lei (pode ser a própria LOA)', 'lei específica', 'dispensa autorização prévia'],
              ['Abre', 'decreto do Executivo', 'decreto do Executivo', 'decreto, com **imediato conhecimento** do Legislativo; **na União, medida provisória**'],
              ['Precisa indicar recurso?', 'sim', 'sim', 'não'],
            ],
          },
          pare: {
            p: 'O prefeito quer abrir crédito especial por decreto, sem lei, porque "tem dinheiro sobrando". Pode?',
            r: 'Não. Especial é autorizado por lei e só depois aberto por decreto (art. 42; CF, art. 167, V).',
          },
        },
        {
          id: 'recursos', titulo: '3. De onde vem o dinheiro', artigos: 'art. 43',
          texto: L(
            'Suplementar e especial **dependem de recursos disponíveis** e de **exposição justificativa** (texto que explica a necessidade). São recursos, desde que não comprometidos:',
            '- **Superávit financeiro** do balanço patrimonial do **exercício anterior** = ativo financeiro − passivo financeiro.',
            '- **Excesso de arrecadação** = saldo positivo das diferenças **acumuladas mês a mês** entre arrecadado e previsto, considerando a tendência do exercício. Desse valor se **deduzem os créditos extraordinários abertos no exercício** (§ 4º).',
            '- **Anulação**, parcial ou total, de dotações ou de créditos adicionais, autorizada em lei: tira de um item, põe em outro.',
            '- **Operações de crédito autorizadas**: empréstimo que a lei permite.',
            'A fonte não define a espécie: anulação, por exemplo, serve tanto ao suplementar quanto ao especial.'),
          pare: {
            p: 'O superávit que serve de recurso é o de qual ano, e sai de qual demonstração?',
            r: 'Do exercício anterior, apurado no balanço patrimonial.',
          },
        },
        {
          id: 'conta', titulo: '4. Conta resolvida: quanto há para abrir crédito?', artigos: 'art. 43, §§ 2º a 4º',
          texto: L(
            'Um município quer abrir crédito suplementar. Dados:',
            '- Diferença entre arrecadado e previsto: janeiro **+40 mil**; fevereiro **−15 mil**; março **+20 mil**.',
            '- Crédito extraordinário já aberto no ano: **10 mil**.',
            '- Balanço do ano anterior: ativo financeiro **500 mil**; passivo financeiro **380 mil**.',
            '- A questão manda desconsiderar a tendência do exercício.',
            'Passo 1, excesso de arrecadação: some **com o sinal**. 40 − 15 + 20 = **45 mil**.',
            'Passo 2, deduza o extraordinário: 45 − 10 = **35 mil** utilizáveis.',
            'Passo 3, superávit financeiro: 500 − 380 = **120 mil**.',
            'Total disponível: 35 + 120 = **155 mil**.',
            'Erros que a banca põe nas alternativas:',
            '- 60 mil: somou só os meses positivos (40 + 20), esquecendo fevereiro.',
            '- 75 mil: somou sem sinal (40 + 15 + 20).',
            '- 45 mil (de excesso): esqueceu de descontar o extraordinário.',
            '- 880 mil: somou ativo e passivo, em vez de subtrair.'),
          pare: {
            p: 'Previsto 100, arrecadado 90 em abril; previsto 100, arrecadado 125 em maio. Excesso acumulado?',
            r: '−10 + 25 = 15.',
          },
        },
        {
          id: 'vigencia', titulo: '5. Até quando vale e o que o ato diz', artigos: 'arts. 45 e 46; CF, art. 167, § 2º',
          texto: L(
            '- Regra: o crédito vale **só no exercício** em que foi aberto.',
            '- Exceção, só para **especial e extraordinário**: autorizados nos **últimos quatro meses** do ano (setembro a dezembro), podem ser **reabertos** no ano seguinte, até o saldo que sobrou.',
            '- **Suplementar nunca é reaberto:** ele reforça uma dotação do ano, que acaba com o ano.',
            '- O ato que abre o crédito indica a **importância** (valor), a **espécie** e a **classificação da despesa**, até onde for possível (art. 46).'),
          pare: {
            p: 'Crédito especial autorizado em novembro, com saldo em 31 de dezembro. Perde-se?',
            r: 'Não necessariamente: pode ser reaberto no ano seguinte, pelo saldo (CF, art. 167, § 2º).',
          },
        },
      ],
      caso: {
        titulo: 'No IF',
        passos: [
          'O IF não abre crédito sozinho: ele pede ao MEC, e quem abre é a União, por lei, decreto ou, no extraordinário, medida provisória **[não conferido: rotina do pedido pelo sistema federal de orçamento]**.',
          'Aumento de alunos com bolsa → suplementar.',
          'Curso novo sem rubrica na LOA → especial.',
          'Vendaval que destelha o campus → extraordinário.',
        ],
      },
      banca: [
        ['Caso que pede a espécie', 'a pista é "já existe dotação?" e "é urgente?". A banca põe a certa com a justificativa da outra ("suplementar, pois não havia dotação").'],
        ['Autorizar ↔ abrir', 'trocados: "autorizados por decreto e abertos por lei".'],
        ['Suplementar ↔ especial', 'trocados nas definições.'],
        ['"O extraordinário depende de lei prévia e de indicação de recursos"', 'falso; isso é dos outros dois.'],
        ['"O suplementar pode ser reaberto no ano seguinte"', 'falso; só especial e extraordinário.'],
        ['Conta de excesso de arrecadação', 'com um mês negativo, ou com extraordinário a deduzir.'],
        ['Distratores fora da lista', 'dotação global (vedada pela Lei 4.320), reserva de contingência, antecipação de receita, crédito "orçamentário". Nenhum é espécie de crédito adicional.'],
      ],
      macete: '**Tem verba? Suplementar. Não tem? Especial. Não dá para esperar? Extraordinário.**',
      checagem: [
        { tipo: 'escolha', p: 'Despesa sem dotação específica, sem urgência:',
          alts: ['especial', 'suplementar', 'extraordinário', 'por antecipação de receita'],
          porque: 'Sem dotação específica é especial (art. 41, II).', secao: 'especies' },
        { tipo: 'completar', p: 'Suplementares e especiais são autorizados por ___ e abertos por ___.',
          alts: ['lei / decreto executivo', 'decreto executivo / lei', 'medida provisória / decreto executivo', 'decreto executivo / portaria'],
          porque: 'Lei e decreto executivo (art. 42).', secao: 'autoriza' },
        { tipo: 'vf', p: 'O crédito extraordinário exige indicação prévia dos recursos.', certa: false,
          porque: 'A exigência de lei prévia e de recursos é do suplementar e do especial (CF, art. 167, V; Lei 4.320, art. 43).', secao: 'autoriza' },
        { tipo: 'escolha', p: 'Diferenças mês a mês: +50, −20, +10; foi aberto extraordinário de 15 no ano; desconsidere a tendência. Excesso utilizável:',
          alts: ['25', '60', '40', '80'],
          porque: '50 − 20 + 10 = 40; menos 15 do extraordinário = 25 (art. 43, §§ 3º e 4º). 60 somou só os positivos; 80 somou sem sinal; 40 esqueceu o extraordinário.', secao: 'conta' },
        { tipo: 'vf', p: 'Crédito suplementar autorizado em outubro pode ser reaberto no exercício seguinte.', certa: false,
          porque: 'Só especial e extraordinário autorizados nos últimos quatro meses (CF, art. 167, § 2º).', secao: 'vigencia' },
        { tipo: 'escolha', p: 'O superávit financeiro usado como recurso é:',
          alts: ['o do exercício anterior, no balanço patrimonial', 'o do exercício corrente, no balanço orçamentário', 'a sobra de qualquer dotação', 'a receita acima da prevista'],
          porque: 'Art. 43, § 1º, I. A receita acima da prevista é excesso de arrecadação.', secao: 'recursos' },
      ],
      mapa: {
        'ges-creditos-adicionais-1': 'especies',
        'ges-creditos-adicionais-2': 'autoriza',
        'ges-creditos-adicionais-3': 'especies',
        'ges-creditos-adicionais-4': 'autoriza',
        'ges-creditos-adicionais-n1': 'recursos',
        'ges-creditos-adicionais-n2': 'conta',
        'ges-creditos-adicionais-n3': 'autoriza',
        'ges-creditos-adicionais-n4': 'recursos',
        'adm-creditos-1': 'especies',
        'adm-creditos-2': 'especies',
        'adm-creditos-3': 'especies',
        'adm-creditos-4': 'especies',
        'adm-creditos-n1': 'recursos',
        'adm-creditos-n2': 'especies',
        'adm-creditos-n3': 'vigencia',
        'adm-creditos-n4': 'autoriza',
      },
      ligacoes: ['ges-governamental', 'adm-pecas', 'ges-principios-orcamentarios', 'adm-restos'],
    },
  };
  if (typeof module !== 'undefined') module.exports = BIBLIA;
  else raiz.BIBLIA = Object.assign(raiz.BIBLIA || {}, BIBLIA);
})(this);
